import {
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Skeleton,
    TablePagination,
  } from "@mui/material";
  import { LocationOn } from "@mui/icons-material";
  import Label from "components/components/label/Label";
  import { formatDateTime2 } from "shared/util/format";
  import { useState } from "react";
  import { useTranslation } from "react-i18next";
  
  import { axiosBaseInstance } from "shared/services/axiosService";
  // import { Base64 } from "js-base64";
  // import { headers } from "shared/setting/headers";
  // import { getUserInfo } from "shared/util/localstorageUtil";
  import FilterReport from "./FilterReport";
  import { AlertWarning } from "shared/services/alertService";
  import ExcelJS from "exceljs";
  import jsPDF from "jspdf";
  import autoTable from "jspdf-autotable"; // สำหรับสร้างตารางใน PDF
  import { saveAs } from "file-saver";

  import { getLang } from "shared/util/localstorageUtil";
  
  import thFontBold from "assets/fonts/THSarabunNew Bold.ttf";
  import thFont from "assets/fonts/THSarabunNew.ttf";
  import Logo from "/src/assets/Logo.png";
  
  const EngineOffReportPage = () => {
    const { t } = useTranslation();
    // const [pageProp, setPageProp] = useState({
    //   page: 0,
    //   size: 100,
    // });
  
    const [pageIndex, setPageIndex] = useState(0);
  
    const [rows, setRows] = useState<any[]>([]);
    //const [inputVal, setInputVal] = useState();
    const [isNoData, setIsNoData] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [fetchingBase64, setFetchingBase64] = useState(false);
  
    const search = async (
      val: any
      // page = pageProp.page,
      // size = pageProp.size
    ) => {
      //console.log(val);
      //setInputVal(val);
      setIsNoData(false);
      setFetching(true);
      try {
        //const profileId = getUserInfoKey("profileId");
        //const token = Base64.encode(JSON.stringify(getUserInfo()));

        // const currentLang = getLang();
        // console.log("Current Language:", currentLang);

        const res: any = await axiosBaseInstance.post(
          import.meta.env.VITE_BASE_URL + `/api/v1/report/engineoff`,
          //`http://localhost:3001/report/engineoff`,
          val,
          // {
          //   headers: {
          //       ...headers,
          //       Authorization: "Bearer " + token
          //   },
          // }
        );
        const { status, data, statusText } = res;
        if (status === 200) {
          //console.log("res JSON", JSON.stringify(res.data, null, 2)); // แปลงเป็น JSON string เพื่อให้อ่านง่าย
  
          // console.log("vehId : " + val.vehId);
          // console.log(val);
  
          setRows(data.result);
        } else {
          setIsNoData(true);
          setRows([]);
          AlertWarning("", statusText.toString());
        }
        setFetching(false);
      } catch (e: any) {
        setRows([]);
        setFetching(false);
        if (e?.response?.status === 404 || e?.response?.status === 500) {
          setIsNoData(true);
          AlertWarning("", t("not-found"), t("ok"));
        } else if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
          AlertWarning(
            "แจ้งเตือน!!!",
            "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
          );
        } else {
          AlertWarning(t("error-occur"), e.toString(), t("ok"));
        }
      }
    };
  
    const handleExport = async (val: IFilterPayload, exportType?: string) => {
      if (exportType === "pdf") {
        await exportPdf(val);
      } else {
        await exportXLSX(val);
      }
    };
  
    // ฟังก์ชันแปลงรูปภาพเป็น Base64
    const imageToBase64 = async (imageUrl: string): Promise<string> => {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    };
  
    const exportXLSX = async (val: IFilterPayload) => {
      setFetchingBase64(true);
      try {
        const res: any = await axiosBaseInstance.post(
          import.meta.env.VITE_BASE_URL + `/api/v1/report/engineoff/export`,
          //`http://localhost:3001/report/engineoff`,
          val
        );
        const { status, data, statusText } = res;
  
        if (status === 200) {
          const result = data.result;
          const plateGroups = splitDataByLicensePlate(result);
  
          const valStartDate = val.startDate;
          const valEndDate = val.endDate;
  
          const workbook = new ExcelJS.Workbook();
  
          // ใส่รูปภาพ (โลโก้) ลงในไฟล์ Excel
          const logoBase64 = await imageToBase64(Logo);
          const logoId = workbook.addImage({
            base64: logoBase64,
            extension: "png", // หรือ 'jpeg', ขึ้นอยู่กับชนิดของรูปภาพ
          });
  
          const reportTitle = t("menu-engine-off");
          const textReport = t("text-report");
  
          Object.keys(plateGroups).forEach(async (plate) => {
            const currentData = plateGroups[plate];
            const worksheet = workbook.addWorksheet(plate || "Report");
  
            // เพิ่มรูปภาพ (โลโก้) ลงใน worksheet
            worksheet.addImage(logoId, {
              tl: { col: 0.5, row: 2 },
              ext: { width: 386 * 0.55, height: 232 * 0.55 }, // ขนาดของโลโก้
            });
  
            // หัวข้อรายงาน
            worksheet.mergeCells("A5:K5");
            worksheet.getCell("E5").value = `${textReport}${reportTitle}`;
            worksheet.getCell("E5").font = {
              name: "Arial",
              size: 22,
              bold: true,
            };
            worksheet.getCell("A5").alignment = {
              horizontal: "center", // จัดข้อความให้อยู่ตรงกลางแนวนอน
              vertical: "middle", // จัดข้อความให้อยู่ตรงกลางแนวตั้ง
            };
  
            // หัวข้อทะเบียนรถ // เพิ่มข้อความ ที่ช่อง A12
            worksheet.mergeCells("A12:B12");
            worksheet.getCell("A12").value = `${t(
              "report-exportpdf-titleVehicles"
            )} : ${plate}`;
            worksheet.getCell("A12").font = {
              name: "Arial",
              size: 14,
            };
  
            // หัวข้อวันเวลาเริ่มต้น-วันเวลาสิ้นสุด // เพิ่มข้อความ ที่ช่อง C12
            worksheet.mergeCells("C12:F12");
            worksheet.getCell("C12").value = `${t(
              "report-export-header-starting-time"
            )} : ${valStartDate} ${t("report-export-header-to")} ${t(
              "report-export-header-ending-time"
            )} : ${valEndDate}`;
            worksheet.getCell("C12").font = {
              name: "Arial",
              size: 14,
            };
  
            // ตั้งค่าหัวคอลัมน์ที่แถว 14
            worksheet.getCell("A14").value = `${t(
              "report-export-header-number"
            )}`;
            worksheet.getCell("B14").value = `${t(
              "report-export-header-registration"
            )}`;
            worksheet.getCell("C14").value = `${t(
              "report-export-header-starting-time"
            )}`;
            worksheet.getCell("D14").value = `${t(
              "report-export-header-ending-time"
            )}`;
            worksheet.getCell("E14").value = `${t(
              "report-export-header-parkingduration"
            )}`;
            worksheet.getCell("F14").value = `${t(
              "report-export-header-location"
            )}`;
            worksheet.getCell("G14").value = `${t(
              "report-export-header-distance_km"
            )}`;
            worksheet.getCell("H14").value = `${t("report-export-header-zone")}`;
            worksheet.getCell("I14").value = `${t(
              "report-export-header-namezone"
            )}`;
            worksheet.getCell("J14").value = `${t("report-export-header-lat")}`;
            worksheet.getCell("K14").value = `${t("report-export-header-lon")}`;
            worksheet.getCell("L14").value = `${t(
              "report-export-header-googlemap"
            )}`;
  
            // ตั้งค่าขนาดคอลัมน์
            worksheet.getColumn("A").width = 15;
            worksheet.getColumn("B").width = 15;
            worksheet.getColumn("C").width = 20;
            worksheet.getColumn("D").width = 20;
            worksheet.getColumn("E").width = 15;
            worksheet.getColumn("F").width = 80;
            worksheet.getColumn("G").width = 15;
            worksheet.getColumn("H").width = 15;
            worksheet.getColumn("I").width = 15;
            worksheet.getColumn("J").width = 15;
            worksheet.getColumn("K").width = 15;
            worksheet.getColumn("L").width = 80;
  
            // กำหนดสีพื้นหลังให้กับหัวคอลัมน์
            const headerStyle: any = {
              font: { size: 14, name: "Arial" },
              alignment: {
                vertical: "center", // ค่าที่ถูกต้องสำหรับ vertical
                horizontal: "center", // ค่า "center" เป็นค่าที่ถูกต้องสำหรับ horizontal
              },
              fill: {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFBFBFBF" }, // สีพื้นหลังเป็นสีเทา
              },
              border: {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" },
              },
            };
  
            // ตั้งค่า font และ fill ให้กับหัวคอลัมน์ (row 14 ในกรณีนี้)
            worksheet.getCell("A14").style = headerStyle;
            worksheet.getCell("B14").style = headerStyle;
            worksheet.getCell("C14").style = headerStyle;
            worksheet.getCell("D14").style = headerStyle;
            worksheet.getCell("E14").style = headerStyle;
            worksheet.getCell("F14").style = headerStyle;
            worksheet.getCell("G14").style = headerStyle;
            worksheet.getCell("H14").style = headerStyle;
            worksheet.getCell("I14").style = headerStyle;
            worksheet.getCell("J14").style = headerStyle;
            worksheet.getCell("K14").style = headerStyle;
            worksheet.getCell("L14").style = headerStyle;
  
            // สร้างสไตล์สำหรับข้อมูล
            const dataStyle: any = {
              font: { size: 11, name: "Arial" },
              alignment: { vertical: "middle", horizontal: "center" }, // จัดข้อความให้อยู่ตรงกลาง
              border: {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" },
              },
            };
            // กำหนดสไตล์ให้กับข้อมูลแต่ละเซลล์
            currentData.forEach((row: any, rowIndex: any) => {
              const rowNumber = rowIndex + 15; // เริ่มจากแถวที่ 15
              const sequenceNumber = rowIndex + 1; // ลำดับของข้อมูลเริ่มจาก 1
  
              worksheet.getCell(`A${rowNumber}`).value = sequenceNumber;
              worksheet.getCell(`B${rowNumber}`).value = row.license_plate ? row.license_plate : '-';
              worksheet.getCell(`C${rowNumber}`).value = row.S_date ? formatDateTime2(row.S_date) : "-";
              worksheet.getCell(`D${rowNumber}`).value = row.E_date ? formatDateTime2(row.E_date) : "-";
              worksheet.getCell(`E${rowNumber}`).value = row.Difftime ? row.Difftime : '-';
              // worksheet.getCell(`F${rowNumber}`).value = row.Th_location ? row.Th_location : '-';
              worksheet.getCell(`F${rowNumber}`).value = row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-';
              worksheet.getCell(`G${rowNumber}`).value = row.Diffdistance ? row.Diffdistance : " - ";
              worksheet.getCell(`H${rowNumber}`).value = row?.InOutZone === 'IN' ? t("in-zone") : row?.InOutZone === 'OUT' ? t("out-zone") : row?.InOutZone === 'NOT' ? '-' : row?.InOutZone
              worksheet.getCell(`I${rowNumber}`).value = row.NameZone && row.NameZone !== 'NOT' ? row.NameZone : '-';
              worksheet.getCell(`J${rowNumber}`).value = row.Lat ? row.Lat.toFixed(5) : "-";
              worksheet.getCell(`K${rowNumber}`).value = row.Lon ? row.Lon.toFixed(5) : "-";
              worksheet.getCell(`L${rowNumber}`).value = row.GoogleMap ? row.GoogleMap : '-';
  
              // เพิ่มสไตล์ border และ alignment ให้แต่ละเซลล์ในแถว
              worksheet.getCell(`A${rowNumber}`).style = dataStyle;
              worksheet.getCell(`B${rowNumber}`).style = dataStyle;
              worksheet.getCell(`C${rowNumber}`).style = dataStyle;
              worksheet.getCell(`D${rowNumber}`).style = dataStyle;
              worksheet.getCell(`E${rowNumber}`).style = dataStyle;
              worksheet.getCell(`F${rowNumber}`).style = dataStyle;
              worksheet.getCell(`G${rowNumber}`).style = dataStyle;
              worksheet.getCell(`H${rowNumber}`).style = dataStyle;
              worksheet.getCell(`I${rowNumber}`).style = dataStyle;
              worksheet.getCell(`J${rowNumber}`).style = dataStyle;
              worksheet.getCell(`K${rowNumber}`).style = dataStyle;
              worksheet.getCell(`L${rowNumber}`).style = dataStyle;
            });
          });
  
          // สร้างไฟล์ Excel เป็น Buffer
          const buffer = await workbook.xlsx.writeBuffer();
  
          const getFormattedDate = () => {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, "0");
            const month = String(now.getMonth() + 1).padStart(2, "0"); // เดือนใน JavaScript เริ่มต้นที่ 0
            const year = now.getFullYear();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            const seconds = String(now.getSeconds()).padStart(2, "0");
            return `${day}${month}${year}_${hours}${minutes}${seconds}`;
          };
  
          const reportName = `${textReport}${reportTitle}_${getFormattedDate()}.xlsx`;
  
          // ดาวน์โหลดไฟล์ Excel
          const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          saveAs(blob, reportName);
  
          setFetchingBase64(false);
        } else {
          AlertWarning(t("error-occur"), statusText.toString());
        }
      } catch (e: any) {
        console.log("Error response:", e?.response); // เพิ่มการ log ข้อผิดพลาด
        console.log("Error message:", e.toString());
  
        if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
          AlertWarning(
            "แจ้งเตือน!!!",
            "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
          );
        } else {
          AlertWarning(
            t("error-occur"),
            e?.response?.data?.message ?? e.toString()
          );
        }
        setFetchingBase64(false);
      }
    };
  
    const exportPdf = async (val: IFilterPayload) => {
      setFetchingBase64(true);
      try {
        const res: any = await axiosBaseInstance.post(
          import.meta.env.VITE_BASE_URL + `/api/v1/report/engineoff/export`,
          //`http://localhost:3001/report/engineoff`,
          val
        );
        const { status, data, statusText } = res;
  
        if (status === 200) {
          const result = data.result;
          const plateGroups = splitDataByLicensePlate(result);
  
          const valStartDate = val.startDate;
          const valEndDate = val.endDate;
  
          // เริ่มสร้าง PDF
          const doc = new jsPDF("landscape");
          // เพิ่มฟอนต์ภาษาไทย
          doc.addFont(thFont, thFont, "normal");
          doc.addFont(thFontBold, thFontBold, "bold");
          doc.setFont("THSarabunNew", "normal"); // ตั้งค่าฟอนต์ภาษาไทย
  
          // แปลงรูปภาพ(โลโก้)เป็น Base64
          const logoBase64 = await imageToBase64(Logo); // ใส่ URL ของโลโก้ที่นี่
  
          const reportTitle = t("menu-engine-off");
          const textReport = t("text-report");
  
          Object.keys(plateGroups).forEach((plate, index) => {
            const currentData = plateGroups[plate];
  
            let xOffset = 8;
  
            if (index > 0) {
              doc.addPage(); // เพิ่มหน้าใหม่สำหรับแต่ละ plate
            }
  
            doc.addImage(
              logoBase64,
              "PNG",
              xOffset,
              10,
              386 * 0.115,
              232 * 0.115
            ); // เพิ่มโลโก้ที่ตำแหน่ง (10, 10) ขนาด 386*232
  
            // ใส่หัวเรื่องรายงาน
            doc.setTextColor(0, 0, 0);
            doc.setFont(thFontBold, "bold");
            doc.setFontSize(26);
            doc.text(`${textReport}${reportTitle}`, 110, 20);
  
            // กำหนดข้อความเพื่อแสดงทะเบียนรถ
            let yOffsetText = 50;
            //const yOffsetText = index === 0 ? 60 : 40;
            doc.setFontSize(16); // ตั้งขนาดฟอนต์ของข้อความทะเบียนรถ
            doc.text(
              `${t("report-exportpdf-titleVehicles")} : ${plate}  ${t(
                "report-export-header-starting-time"
              )} : ${valStartDate} ${t("report-export-header-to")} ${t(
                "report-export-header-ending-time"
              )} : ${valEndDate}`,
              xOffset,
              yOffsetText
            ); // แสดงข้อความ
  
            // กำหนดข้อมูลตาราง
            const tableHead = [
              `${t("report-export-header-number")}`,
              `${t("report-export-header-registration")}`,
              `${t("report-export-header-starting-time")}`,
              `${t("report-export-header-ending-time")}`,
              `${t("report-export-header-parkingduration")}`,
              `${t("report-export-header-location")}`,
              `${t("report-export-header-distance_km")}`,
              `${t("report-export-header-zone")}`,
              `${t("report-export-header-namezone")}`,
              `${t("report-export-header-lat")}`,
              `${t("report-export-header-lon")}`,
              `${t("report-export-header-googlemap")}`,
            ];
  
            // ใส่ข้อมูลตาราง
            const tableData = currentData.map((row: any, rowIndex: any) => [
              rowIndex + 1,
              row.license_plate ? row.license_plate : '-',
              row.S_date ? formatDateTime2(row.S_date) : "-",
              row.E_date ? formatDateTime2(row.E_date) : "-",
              row.Difftime ? row.Difftime : '-',
              // row.S_location ? row.S_location : '-',
              row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-',
              row.Diffdistance ? row.Diffdistance : " - ",
              // row?.InOutZone === "IN" ? "เข้า" : row?.InOutZone === "OUT" ? "ออก" : row?.InOutZone,
              row?.InOutZone === 'IN' ? t("in-zone") : row?.InOutZone === 'OUT' ? t("out-zone") : row?.InOutZone === 'NOT' ? '-' : row?.InOutZone,
              row.NameZone && row.NameZone !== 'NOT' ? row.NameZone : '-',
              row.Lat ? row.Lat.toFixed(5) : '-',
              row.Lon ? row.Lon.toFixed(5) : "-",
              row.GoogleMap ? row.GoogleMap : '-'
            ]);
  
            yOffsetText += 5;
  
            // สร้างตารางใน PDF โดยใช้ autoTable
            autoTable(doc, {
              startY: yOffsetText, // กำหนดตำแหน่งเริ่มต้นของตาราง
              margin: { left: xOffset }, // กำหนดตำแหน่งเริ่มต้นบนแกน X
              head: [tableHead],
              body: tableData,
              columnStyles: {
                0: { cellWidth: 15 }, // กำหนดความกว้างของคอลัมน์ที่ 0 (หมายเลข)
                1: { cellWidth: 20 }, // กำหนดความกว้างของคอลัมน์ที่ 1 (ทะเบียนรถ)
                2: { cellWidth: 25 }, // กำหนดความกว้างของคอลัมน์ที่ 2 (เวลาเริ่มต้น)
                3: { cellWidth: 25 }, // กำหนดความกว้างของคอลัมน์ที่ 3 (เวลาสิ้นสุด)
                4: { cellWidth: 20 }, // กำหนดความกว้างของคอลัมน์ที่ 4 (ระยะเวลาที่จอด)
                5: { cellWidth: 40 }, // กำหนดความกว้างของคอลัมน์ที่ 5 (สถานที่)
                6: { cellWidth: 17 }, // กำหนดความกว้างของคอลัมน์ที่ 6 (ระยะทางรวม)
                7: { cellWidth: 10 }, // กำหนดความกว้างของคอลัมน์ที่ 7 (เข้าออกโซน)
                8: { cellWidth: 23 }, // กำหนดความกว้างของคอลัมน์ที่ 8 (ชื่อโซน)
                9: { cellWidth: 18 }, // กำหนดความกว้างของคอลัมน์ที่ 9 (ละติจูด)
                10: { cellWidth: 18 }, // กำหนดความกว้างของคอลัมน์ที่ 10 (ลองจิจูด)
                11: { cellWidth: 50 }, // กำหนดความกว้างของคอลัมน์ที่ 11 (GoogleMap)
              },
              styles: {
                font: thFont,
              },
              headStyles: { fontSize: 15, fontStyle: "bold" }, // กำหนดขนาดฟอนต์และสไตล์ของหัวตาราง
              bodyStyles: { fontSize: 12 }, // กำหนดขนาดฟอนต์ของข้อมูลในตาราง
              rowPageBreak: "avoid", // ทำให้ row ย้ายไปหน้าใหม่เลยถ้ามันจะถูกตัดกลาง
              tableWidth: "auto", // ทำให้ตารางเลื่อนได้ ถ้ากว้างเกินหน้า PDF
              pageBreak: "auto", // แบ่งตารางเป็นหลายหน้าอัตโนมัติ
            });
          });
  
          // เพิ่มหมายเลขหน้าในทุกหน้าของ PDF
          const totalPages = doc.getNumberOfPages();
          for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(14);
            doc.text(
              `Page ${i} of ${totalPages}`,
              doc.internal.pageSize.width - 26,
              doc.internal.pageSize.height - 10
            );
          }
  
          // ดาวน์โหลด PDF
          const getFormattedDate = () => {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, "0");
            const month = String(now.getMonth() + 1).padStart(2, "0"); // เดือนใน JavaScript เริ่มต้นที่ 0
            const year = now.getFullYear();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            const seconds = String(now.getSeconds()).padStart(2, "0");
            return `${day}${month}${year}_${hours}${minutes}${seconds}`;
          };
  
          const reportName = `${textReport}${reportTitle}_${getFormattedDate()}.pdf`;
  
          doc.save(reportName); // ดาวน์โหลดไฟล์ PDF
          setFetchingBase64(false);
        } else {
          AlertWarning(t("error-occur"), statusText.toString());
        }
      } catch (e: any) {
        console.log("Error response:", e?.response); // เพิ่มการ log ข้อผิดพลาด
        console.log("Error message:", e.toString());
  
        if (e?.response?.status === 504 || e?.code === "ERR_NETWORK") {
          AlertWarning(
            "แจ้งเตือน!!!",
            "เนื่องจากเงื่อนไขที่เลือกมีปริมาณข้อมูลจำนวนมาก กรุณาระบุช่วงเวลาให้น้อยลง"
          );
        } else {
          AlertWarning(
            t("error-occur"),
            e?.response?.data?.message ?? e.toString()
          );
        }
        setFetchingBase64(false);
      }
    };
  
    // New: Function to split data by license plates
    const splitDataByLicensePlate = (data: any[]) => {
      const plateGroups: any = {};
      data.forEach((row) => {
        if (!plateGroups[row.license_plate]) {
          plateGroups[row.license_plate] = [];
        }
        plateGroups[row.license_plate].push(row);
      });
      return plateGroups;
    };
    const plateGroups = splitDataByLicensePlate(rows);
  
    // ตัวแบ่งหน้าข้อมูล
    const handlePageChange = (_event: unknown, newPage: number) => {
      setPageIndex(newPage);
    };
  
    const plates = Object.keys(plateGroups); // ดึงทะเบียนทั้งหมด
    const currentPlate = plates[pageIndex]; // เลือกทะเบียนจากหน้าปัจจุบัน
    const currentData = plateGroups[currentPlate] || []; // ข้อมูลของทะเบียนในหน้านั้น
  
    return (
      <>
        <Label text={t("menu-engine-off")} type="header" />
        <Divider className="mt-2 mb-4" />
  
        <FilterReport
          onExportClicked={handleExport}
          eventId="EngineOff"
          type="EngineOff"
          isFetchingData={fetching}
          filterInput={[
            "customer",
            "fleet",
            "date",
            "vehicle",
            "zoneEntryExit",
            "parkingDuration",
          ]}
          onSearchClicked={search}
          dataLength={rows?.length}
          isFetchingBase64={fetchingBase64}
        ></FilterReport>
  
        {fetching ? (
          <div style={{ height: "80vh", marginTop: "-10vh" }}>
            <Skeleton width="100%" height="100%" />
          </div>
        ) : rows?.length ? (
          <>
            {currentPlate && (
              <div className="groupData">
                <div className="section-body section-body__table">
                  <h2 className="titleHead">
                    <span>{t("text-dataTable")}</span> {currentPlate}
                  </h2>
                  <TableContainer
                    sx={{
                      maxHeight: "50vh",
                      overflow: "auto",
                      mt: 4,
                    }}
                  >
                    <Table
                      sx={{ minWidth: 650 }}
                      stickyHeader
                      aria-label="sticky table"
                    >
                      <TableHead
                        sx={{
                          ".MuiTableCell-head": {
                            backgroundColor: "#F0F0F0",
                            color: "black",
                          },
                        }}
                      >
                        <TableRow>
                          <TableCell align="center">
                            {t("licensePlate")}
                          </TableCell>
                          <TableCell align="center">
                            {t("report-starting-time")}
                          </TableCell>
                          <TableCell align="center">
                            {t("report-ending-time")}
                          </TableCell>
                          <TableCell align="center">
                            {t("report-parkingduration")}
                          </TableCell>
                          <TableCell align="center">
                            {t("report-place")}
                          </TableCell>
                          <TableCell align="center">
                            {t("report-distance_km")}
                          </TableCell>
                          <TableCell align="center">{t("report-zone")}</TableCell>
                          <TableCell align="center">
                            {t("report-namezone")}
                          </TableCell>
                          <TableCell align="center">{t("report-lat")}</TableCell>
                          <TableCell align="center">{t("report-lon")}</TableCell>
                          <TableCell align="center">
                            {t("report-googlemap")}
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {currentData.map((row: any, index: number) => (
                          <TableRow key={index}>
                            <TableCell>{row.license_plate ? row.license_plate : '-'}</TableCell>
                            <TableCell>{row.S_date ? formatDateTime2(row.S_date) : "-"}</TableCell>
                            <TableCell>{row.E_date ? formatDateTime2(row.E_date) : "-"}</TableCell>
                            <TableCell>{row.Difftime ? row.Difftime : '-'}</TableCell>
                            <TableCell>
                              {/* {row.Th_location ? row.Th_location : '-'} */}
                              {row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-'}
                            </TableCell>
                            <TableCell align="center">
                              {row.Diffdistance ? row.Diffdistance : " - "}
                            </TableCell>
                            <TableCell>
                              {row?.InOutZone === 'IN' ? t("in-zone") : row?.InOutZone === 'OUT' ? t("out-zone") : row?.InOutZone === 'NOT' ? '-' : row?.InOutZone}
                            </TableCell>
                            <TableCell>{row.NameZone && row.NameZone !== 'NOT' ? row.NameZone : '-'}</TableCell>
                            <TableCell>{row.Lat ? row.Lat.toFixed(5) : '-'}</TableCell>
                            <TableCell>{row.Lon ? row.Lon.toFixed(5) : '-'}</TableCell>
                            <TableCell align="center">
                              <a
                                href={row?.GoogleMap}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <LocationOn color="primary" fontSize="large" />
                              </a>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              </div>
            )}
            <TablePagination
              component="div"
              count={plates.length} // จำนวนของทะเบียนทั้งหมด
              page={pageIndex}
              onPageChange={handlePageChange}
              rowsPerPage={1} // แสดงข้อมูล 1 ทะเบียนต่อ 1 หน้า
              rowsPerPageOptions={[1]} // กำหนดให้แสดงแค่ 1 ทะเบียนต่อหน้า
              labelDisplayedRows={({ from, count }) =>
                `${t("text-pagefrom")} ${from} ${t("text-pagecount")} ${count}`
              } // ปรับการแสดงผลที่นี่
            />
          </>
        ) : (
          <></>
        )}
        {isNoData ? <div className="ml-4 mt-10">{t("not-found")}</div> : <></>}
      </>
    );
  };
  
  export default EngineOffReportPage;