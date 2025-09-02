import { LocationOn } from "@mui/icons-material";
import {
  Divider,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import Label from "components/components/label/Label";
import { formatDateTime2 } from "shared/util/format";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs"; // ใช้ dayjs สำหรับการจัดการวันที่และเวลา
import duration from "dayjs/plugin/duration"; // นำเข้า plugin duration ของ dayjs
dayjs.extend(duration);

//New
import { axiosBaseInstance } from "shared/services/axiosService";
import FilterReport from "./FilterReport";
import { AlertWarning } from "shared/services/alertService";
import ExcelJS from "exceljs";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // สำหรับสร้างตารางใน PDF
import { saveAs } from "file-saver";

import { getLang } from "shared/util/localstorageUtil";

import thFontBold from "assets/fonts/THSarabunNew Bold.ttf";
import thFont from "assets/fonts/THSarabunNew.ttf";
import Logo from "/src/assets/Logo.png";

// //New

const OverSpeedTimeReportPage = () => {
  const { t } = useTranslation();

  const processSpeedingData = (data: any, overSpeedLimit: string) => {
    const processedData = [];
    let currentStartDateTime: string | null = null;
    let lastEndDateTime: string | null = null;
    //let lastSpeedingEvent: any = null; // SPEEDING ล่าสุด
    let firstSpeedingEvent: any = null;
    let maxSpeed: number | null = null;
    let minSpeed: number | null = null;
    let speeds: number[] = [];
    const limitDuration = parseInt(overSpeedLimit, 10) * 60 * 1000; // เปลี่ยนค่าเป็น milliseconds

    data.forEach((item: any) => {
      if (item.EventLocation === "SPEEDING") {
        if (currentStartDateTime === null) {
          // เริ่มต้นช่วงใหม่
          currentStartDateTime = item.S_date;
          firstSpeedingEvent = item; // เก็บเหตุการณ์ SPEEDING แรก
          //
          maxSpeed = item.Speed; // กำหนดค่าความเร็วเริ่มต้น
          minSpeed = item.Speed;
          speeds = [item.Speed]; // เริ่มเก็บข้อมูลความเร็ว
        } else {
          // ปรับปรุงค่าความเร็วสูงสุดและต่ำสุด
          maxSpeed = Math.max(maxSpeed!, item.Speed);
          minSpeed = Math.min(minSpeed!, item.Speed);
          speeds.push(item.Speed); // เพิ่มความเร็วลงในอาร์เรย์
        }
        lastEndDateTime = item.S_date;
        //lastSpeedingEvent = item; // เก็บข้อมูลล่าสุดของ SPEEDING
      } else {
        if (currentStartDateTime !== null) {
          // เพิ่มแถวของช่วง SPEEDING ที่รวมกัน
          const avgSpeed =
            speeds.length > 0
              ? Math.ceil(
                  speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length
                )
              : 0;
          // คำนวณระยะเวลา DateTime และ EndDateTime
          const start = dayjs(currentStartDateTime);
          const end = dayjs(lastEndDateTime);
          //const diffTime = dayjs.duration(end.diff(start)).format("HH:mm:ss");
          const totalDuration = end.diff(start);

          if (totalDuration >= limitDuration) {
            processedData.push({
              ...firstSpeedingEvent, // ใช้ข้อมูลจากเหตุการณ์ SPEEDING แรก
              //...lastSpeedingEvent, // ใช้ข้อมูลจากเหตุการณ์ SPEEDING ล่าสุด
              EventLocation: "SPEEDING", // ตั้งค่า EventLocation เป็น SPEEDING
              DateTime: currentStartDateTime,
              EndDateTime: lastEndDateTime,
              maxSpeed, // เพิ่มคอลัมน์ความเร็วสูงสุด
              minSpeed, // เพิ่มคอลัมน์ความเร็วต่ำสุด
              avgSpeed, // เพิ่มคอลัมน์ความเร็วเฉลี่ย
              //diffTime, // เพิ่มคอลัมน์ระยะเวลาเกินกำหนด
              diffTime: dayjs.duration(totalDuration).format("HH:mm:ss"),
            });
          }

          // รีเซ็ตช่วง
          currentStartDateTime = null;
          lastEndDateTime = null;
          //lastSpeedingEvent = null;
          firstSpeedingEvent = null; // รีเซ็ตเหตุการณ์ SPEEDING แรก
          maxSpeed = null;
          minSpeed = null;
          speeds = [];
        }
      }
    });

    // เพิ่มแถวสุดท้ายหากมีข้อมูลอยู่
    if (currentStartDateTime !== null && lastEndDateTime !== null) {
      const avgSpeed =
        speeds.length > 0
          ? Math.ceil(
              speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length
            )
          : 0;
      // คำนวณระยะเวลา DateTime และ EndDateTime
      const start = dayjs(currentStartDateTime);
      const end = dayjs(lastEndDateTime);
      //const diffTime = dayjs.duration(end.diff(start)).format("HH:mm:ss");
      const totalDuration = end.diff(start);
      if (totalDuration >= limitDuration) {
        processedData.push({
          ...firstSpeedingEvent, // ใช้ข้อมูลจากเหตุการณ์ SPEEDING แรก
          //...lastSpeedingEvent, // ใช้ข้อมูลจากเหตุการณ์ SPEEDING ล่าสุด
          EventLocation: "SPEEDING",
          DateTime: currentStartDateTime,
          EndDateTime: lastEndDateTime,
          maxSpeed,
          minSpeed,
          avgSpeed, // เพิ่มคอลัมน์ความเร็วเฉลี่ย
          //diffTime, // เพิ่มคอลัมน์ระยะเวลาเกินกำหนด
          diffTime: dayjs.duration(totalDuration).format("HH:mm:ss"),
        });
      }
    }
    return processedData;
  };

  // NewArray
  const [rows, setRows] = useState<any[]>([]);
  //const [inputVal, setInputVal] = useState();
  const [isNoData, setIsNoData] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [fetchingBase64, setFetchingBase64] = useState(false);
  // const [pageProp, setPageProp] = useState({
  //   page: 0,
  //   size: 100,
  // });

  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    if (rows.length === 0) {
      setPageIndex(0); // รีเซ็ตหน้าเป็นหน้าที่ 0
    }
  }, [rows]);

  const search = async (
    val: any
    // page = pageProp.page,
    // size = pageProp.size
  ) => {
    //console.log("val" + JSON.stringify(val, null, 2));
    //setInputVal(val);
    setIsNoData(false);
    setFetching(true);
    try {
      //const profileId = getUserInfoKey("profileId");
      
      // const currentLang = getLang();
      // console.log("Current Language:", currentLang);
      
      const res: any = await axiosBaseInstance.post(
        import.meta.env.VITE_BASE_URL + `/api/v1/report/overspeedlimit`,
        //`http://localhost:3001/report/overspeedlimit`,
        val,
      );
      const { status, statusText } = res;
      if (status === 200) {
        //console.log("vehId : " + val.vehId);
        //console.log("res : " + res);
        // console.log(JSON.stringify(res, null, 2));
        //console.log(res.data);
        //console.log("data :" + data);
        // const data = res.data.result;
        // setRows(data.result);
        const processedData = processSpeedingData(
          res.data.result,
          val.overSpeedLimit
        );
        // ตรวจสอบว่าข้อมูลประมวลผลแล้วว่างหรือไม่
        if (processedData.length === 0) {
          setIsNoData(true); // แจ้งว่าไม่มีข้อมูล
          setRows([]); // รีเซ็ตข้อมูล rows
          AlertWarning("", t("not-found"), t("ok")); // แสดงข้อความแจ้งเตือน
        } else {
          setRows(processedData); // บันทึกข้อมูลลงใน rows หากมีข้อมูล
        }
        //setRows(processedData); // บันทึกข้อมูลที่ประมวลผลแล้วลงใน rows
        // ตรวจสอบทุกแถวเป็น "LOCATION" ไหม
        // const allLocations = processedData.every(
        //   (row: any) => row.EventLocation === "LOCATION"
        // );
        // if (allLocations) {
        //   AlertWarning("", t("not-found"), t("ok"));
        // }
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
        import.meta.env.VITE_BASE_URL + `/api/v1/report/overspeedlimit/export`,
        //`http://localhost:3001/report/overspeedlimit`,
        val
      );
      const { status, data, statusText } = res;

      if (status === 200) {
        const result = data.result;
        // ประมวลผลข้อมูลเพื่อให้ได้ EndDateTime
        const overSpeedLimit = val.overSpeedLimit || "";
        const processedData = processSpeedingData(result, overSpeedLimit);
        const plateGroups = splitDataByLicensePlate(processedData);

        const valStartDate = val.startDate;
        const valEndDate = val.endDate;

        const workbook = new ExcelJS.Workbook();

        // ใส่รูปภาพ (โลโก้) ลงในไฟล์ Excel
        const logoBase64 = await imageToBase64(Logo);
        const logoId = workbook.addImage({
          base64: logoBase64,
          extension: "png", // หรือ 'jpeg', ขึ้นอยู่กับชนิดของรูปภาพ
        });

        const reportTitle = t("menu-over-speedtime");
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
          worksheet.mergeCells('A5:K5');
          worksheet.getCell("E5").value = `${textReport}${reportTitle}`;
          worksheet.getCell("E5").font = {
            name: "Arial",
            size: 22,
            bold: true,
          };
          worksheet.getCell('A5').alignment = {
            horizontal: 'center', // จัดข้อความให้อยู่ตรงกลางแนวนอน
            vertical: 'middle',   // จัดข้อความให้อยู่ตรงกลางแนวตั้ง
          };

          // หัวข้อทะเบียนรถ // เพิ่มข้อความ ที่ช่อง A12
          worksheet.mergeCells('A12:B12');
          worksheet.getCell("A12").value = `${t('report-exportpdf-titleVehicles')} : ${plate}`;
          worksheet.getCell("A12").font = {
            name: "Arial",
            size: 14,
          };

          // หัวข้อวันเวลาเริ่มต้น-วันเวลาสิ้นสุด // เพิ่มข้อความ ที่ช่อง C12
          worksheet.mergeCells('C12:F12');
          worksheet.getCell("C12").value = `${t('report-export-header-starting-time')} : ${valStartDate} ${t('report-export-header-to')} ${t('report-export-header-ending-time')} : ${valEndDate}`;
          worksheet.getCell("C12").font = {
            name: "Arial",
            size: 14,
          };

          // ตั้งค่าหัวคอลัมน์ที่แถว 14
          worksheet.getCell("A14").value = `${t("report-export-header-number")}`;
          worksheet.getCell("B14").value = `${t("report-export-header-registration")}`;
          worksheet.getCell("C14").value = `${t("report-export-header-starting-time")}`;
          worksheet.getCell("D14").value = `${t("report-export-header-ending-time")}`;
          worksheet.getCell("E14").value = `${t("report-export-header-overdurperiod")}`;
          worksheet.getCell("F14").value = `${t("report-export-header-location")}`;
          worksheet.getCell("G14").value = `${t("report-export-header-minspeed")}`;
          worksheet.getCell("H14").value = `${t("report-export-header-maxspeed")}`;
          worksheet.getCell("I14").value = `${t("report-export-header-avgspeed")}`;
          worksheet.getCell("J14").value = `${t("report-export-header-lat")}`;
          worksheet.getCell("K14").value = `${t("report-export-header-lon")}`;
          worksheet.getCell("L14").value = `${t("report-export-header-googlemap")}`;

          // ตั้งค่าขนาดคอลัมน์
          worksheet.getColumn("A").width = 15;
          worksheet.getColumn("B").width = 15;
          worksheet.getColumn("C").width = 20;
          worksheet.getColumn("D").width = 20;
          worksheet.getColumn("E").width = 15;
          worksheet.getColumn("F").width = 80;
          worksheet.getColumn("G").width = 20;
          worksheet.getColumn("H").width = 20;
          worksheet.getColumn("I").width = 20;
          worksheet.getColumn("J").width = 15;
          worksheet.getColumn("K").width = 15;
          worksheet.getColumn("L").width = 80;

          // กำหนดสีพื้นหลังให้กับหัวคอลัมน์
          const headerStyle:any = {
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
          const dataStyle:any = {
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
            
            //console.log("currentData", currentData);

            worksheet.getCell(`A${rowNumber}`).value = sequenceNumber;
            worksheet.getCell(`B${rowNumber}`).value = row.license_plate ? row.license_plate : '-';
            worksheet.getCell(`C${rowNumber}`).value = row.DateTime ? formatDateTime2(row.DateTime) : '-';
            worksheet.getCell(`D${rowNumber}`).value = row.EndDateTime ? formatDateTime2(row.EndDateTime) : '-';
            worksheet.getCell(`E${rowNumber}`).value = row.diffTime ? row.diffTime : '-';
            // worksheet.getCell(`F${rowNumber}`).value = row.Th_location ? row.Th_location: '-';
            worksheet.getCell(`F${rowNumber}`).value = row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-';
            worksheet.getCell(`G${rowNumber}`).value = row.minSpeed ? row.minSpeed : '-';
            worksheet.getCell(`H${rowNumber}`).value = row.maxSpeed ? row.maxSpeed : '-';
            worksheet.getCell(`I${rowNumber}`).value = row.avgSpeed ? row.avgSpeed : '-';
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
        const res = await axiosBaseInstance.post(
          import.meta.env.VITE_BASE_URL + `/api/v1/report/overspeedlimit/export`,
          //`http://localhost:3001/report/overspeedlimit`,
            val
        );
        const { status, data, statusText } = res;

        if (status === 200) {
            const result = data.result;
            const overSpeedLimit = val.overSpeedLimit || "";
            const processedData = processSpeedingData(result, overSpeedLimit);
            const plateGroups = splitDataByLicensePlate(processedData);

            const valStartDate = val.startDate;
            const valEndDate = val.endDate;

            const doc = new jsPDF('landscape');
            // เพิ่มฟอนต์ภาษาไทย
            doc.addFont(thFont, thFont, "normal");
            doc.addFont(thFontBold, thFontBold, "bold");
            doc.setFont("THSarabunNew", "normal"); // ตั้งค่าฟอนต์ภาษาไทย

            // แปลงรูปภาพ(โลโก้)เป็น Base64
            const logoBase64 = await imageToBase64(Logo); // ใส่ URL ของโลโก้ที่นี่
            
            const reportTitle = t("menu-over-speedtime");
            const textReport = t("text-report");

            Object.keys(plateGroups).forEach((plate, index) => {
                const currentData = plateGroups[plate];

                let xOffset = 8;

                if (index > 0) {
                    doc.addPage(); // เพิ่มหน้าใหม่สำหรับแต่ละ license plate
                }

                doc.addImage(logoBase64, 'PNG', xOffset, 10, 386 * 0.115, 232 * 0.115); // เพิ่มโลโก้ที่ตำแหน่ง (10, 10) ขนาด 50x15

                
                // ใส่หัวเรื่องรายงาน
                doc.setTextColor(0, 0, 0); 
                doc.setFont(thFontBold, "bold");
                doc.setFontSize(26);
                doc.text(`${textReport}${reportTitle}`, 110, 20);

                // กำหนดข้อความเพื่อแสดงทะเบียนรถ
                let yOffsetText = 50;
                //const yOffsetText = index === 0 ? 60 : 40;
                doc.setFontSize(16); // ตั้งขนาดฟอนต์ของข้อความทะเบียนรถ
                doc.text(`${t('report-exportpdf-titleVehicles')} : ${plate}  ${t('report-export-header-starting-time')} : ${valStartDate} ${t('report-export-header-to')} ${t('report-export-header-ending-time')} : ${valEndDate}`, xOffset, yOffsetText); // แสดงข้อความ

                // กำหนดข้อมูลตาราง
                const tableHead = [
                    `${t("report-export-header-number")}`,
                    `${t("report-export-header-registration")}`,
                    `${t("report-export-header-starting-time")}`,
                    `${t("report-export-header-ending-time")}`,
                    `${t("report-export-header-overdurperiod")}`,
                    `${t("report-export-header-location")}`,
                    `${t("report-export-header-minspeed")}`,
                    `${t("report-export-header-maxspeed")}`,
                    `${t("report-export-header-avgspeed")}`,
                    `${t("report-export-header-lat")}`,
                    `${t("report-export-header-lon")}`,
                    `${t("report-export-header-googlemap")}`
                ];

                const tableData = currentData.map((row: any, rowIndex: any) => [
                    rowIndex + 1,
                    row.license_plate ? row.license_plate : '-',
                    row.DateTime ? formatDateTime2(row.DateTime) : '-',
                    row.EndDateTime ? formatDateTime2(row.EndDateTime) : '-',
                    row.diffTime ? row.diffTime : '-',
                    // row.S_location ? row.S_location: '-',
                    row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-',
                    row.minSpeed ? row.minSpeed : '-',
                    row.maxSpeed ? row.maxSpeed : '-',
                    row.avgSpeed ? row.avgSpeed : '-',
                    row.Lat ? row.Lat.toFixed(5) : "-",
                    row.Lon ? row.Lon.toFixed(5) : "-",
                    row.GoogleMap ? row.GoogleMap : '-'
                ]);

                yOffsetText += 5;

                autoTable(doc, {
                    startY: yOffsetText, // กำหนดตำแหน่งเริ่มต้นของตาราง
                    margin: { left: xOffset },  // กำหนดตำแหน่งเริ่มต้นบนแกน X
                    head: [tableHead],
                    body: tableData,
                    columnStyles: {
                      0: { cellWidth: 15 },  // กำหนดความกว้างของคอลัมน์ที่ 0 (หมายเลข)
                      1: { cellWidth: 20 },  // กำหนดความกว้างของคอลัมน์ที่ 1 (ทะเบียนรถ)
                      2: { cellWidth: 25 },  // กำหนดความกว้างของคอลัมน์ที่ 2 (เวลาเริ่มต้น)
                      3: { cellWidth: 25 },  // กำหนดความกว้างของคอลัมน์ที่ 3 (เวลาสิ้นสุด)
                      4: { cellWidth: 20 },  // กำหนดความกว้างของคอลัมน์ที่ 4 (ระยะเวลาเกินกำหนด)
                      5: { cellWidth: 40 },  // กำหนดความกว้างของคอลัมน์ที่ 5 (สถานที่)
                      6: { cellWidth: 20 },  // กำหนดความกว้างของคอลัมน์ที่ 6 (ความเร็วต่ำสุด)
                      7: { cellWidth: 20 },  // กำหนดความกว้างของคอลัมน์ที่ 7 (ความเร็วสูงสุด)
                      8: { cellWidth: 16 },  // กำหนดความกว้างของคอลัมน์ที่ 8 (ความเร็วเฉลี่ย)
                      9: { cellWidth: 20 },  // กำหนดความกว้างของคอลัมน์ที่ 9 (ละติจูด)
                      10: { cellWidth: 20 }, // กำหนดความกว้างของคอลัมน์ที่ 10 (ลองจิจูด)
                      11: { cellWidth: 40 }  // กำหนดความกว้างของคอลัมน์ที่ 11 (GoogleMap)
                    },
                    styles: {
                      font: thFont,
                      cellWidth: 'wrap', // ขยายความกว้างของเซลล์ให้พอดีกับเนื้อหา
                    },
                    headStyles: { fontSize: 15, fontStyle: 'bold'}, // กำหนดขนาดฟอนต์และสไตล์ของหัวตาราง
                    bodyStyles: { fontSize: 12, }, // กำหนดขนาดฟอนต์ของข้อมูลในตาราง
                    rowPageBreak: 'avoid', // ทำให้ row ย้ายไปหน้าใหม่เลยถ้ามันจะถูกตัดกลาง
                    tableWidth: 'auto', // ทำให้ตารางเลื่อนได้ ถ้ากว้างเกินหน้า PDF
                    pageBreak: 'auto', // แบ่งตารางเป็นหลายหน้าอัตโนมัติ
                });
            });

            // เพิ่มหมายเลขหน้าในทุกหน้าของ PDF
            const totalPages = doc.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
              doc.setPage(i);
              doc.setFontSize(14);
              doc.text(`Page ${i} of ${totalPages}`, doc.internal.pageSize.width - 26, doc.internal.pageSize.height - 10);
            }

            const getFormattedDate = () => {
                const now = new Date();
                const day = String(now.getDate()).padStart(2, "0");
                const month = String(now.getMonth() + 1).padStart(2, "0"); 
                const year = now.getFullYear();
                const hours = String(now.getHours()).padStart(2, "0");
                const minutes = String(now.getMinutes()).padStart(2, "0");
                const seconds = String(now.getSeconds()).padStart(2, "0");
                return `${day}${month}${year}_${hours}${minutes}${seconds}`;
            };

            const reportName = `${textReport}${reportTitle}_${getFormattedDate()}.pdf`;

            // ดาวน์โหลดไฟล์ PDF
            doc.save(reportName);
            setFetchingBase64(false);
        } else {
            AlertWarning(t("error-occur"), statusText.toString());
        }
    } catch (e: any) {
        console.log("Error response:", e?.response);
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

  const handlePageChange = (_event: unknown, newPage: number) => {
    setPageIndex(newPage);
  };

  // const plates = Object.keys(plateGroups); // ดึงทะเบียนทั้งหมด
  // const currentPlate = plates[pageIndex]; // เลือกทะเบียนจากหน้าปัจจุบัน
  // const currentData = plateGroups[currentPlate] || []; // ข้อมูลของทะเบียนในหน้านั้น
   
  const plates = rows.length > 0 ? Object.keys(plateGroups) : [];
  const currentPlate = plates[pageIndex] || null; // หากไม่มีทะเบียน ให้ใช้ค่า null
  const currentData = currentPlate ? plateGroups[currentPlate] : [];

  // //NewArray

  return (
    <>
      <Label text={t("menu-over-speedtime")} type="header" />
      <Divider className="mt-2 mb-4" />
      <FilterReport
        onExportClicked={handleExport}
        eventId="overSpeedLimit"
        type="overSpeedLimit"
        isFetchingData={fetching}
        filterInput={["customer", "fleet", "date", "vehicle", "overSpeedLimit"]}
        onSearchClicked={(val) => search(val)}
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
                        {/* <TableCell>EventLocation</TableCell> */}
                        {/* <TableCell>eventID</TableCell> */}
                        <TableCell align="center">
                          {t("report-starting-time")}
                        </TableCell>
                        <TableCell align="center">
                          {t("report-ending-time")}
                        </TableCell>
                        <TableCell align="center">
                          {t("report-overdurperiod")}
                        </TableCell>
                        <TableCell align="center">
                          {t("report-place")}
                        </TableCell>
                        {/* <TableCell>ความเร็ว</TableCell> */}
                        <TableCell align="center">
                          {t("report-minspeed")}
                        </TableCell>
                        <TableCell align="center">
                          {t("report-maxspeed")}
                        </TableCell>
                        <TableCell align="center">
                          {t("report-avgspeed")}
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
                          {/* <TableCell>{row.EventLocation}</TableCell> */}
                          {/* <TableCell>{row.EventID}</TableCell> */}
                          {/* <TableCell>{formatDateTime2(row.DateTime)}</TableCell>
                          <TableCell>{formatDateTime2(row.EndDateTime)}</TableCell> */}
                          <TableCell>{row.DateTime ? formatDateTime2(row.DateTime) : "-"}</TableCell>
                          <TableCell>{row.EndDateTime ? formatDateTime2(row.EndDateTime) : "-"}</TableCell>
                          <TableCell>{row.diffTime ? row.diffTime : '-'}</TableCell>
                          <TableCell>
                            {/* {row.S_location ? row.S_location : '-'} */}
                            {row ? (getLang() === 'TH' ? row.Th_location : row.En_location ?? '-') : '-'}
                          </TableCell>
                          {/* <TableCell align="center">{row.ความเร็ว}</TableCell> */}
                          <TableCell align="center">{row.minSpeed ? row.minSpeed : '-'}</TableCell>
                          <TableCell align="center">{row.maxSpeed ? row.maxSpeed : '-'}</TableCell>
                          <TableCell align="center">{row.avgSpeed ? row.avgSpeed : '-'}</TableCell>
                          <TableCell>{row.Lat ? row.Lat.toFixed(5) : '-'}</TableCell>
                          <TableCell>{row.Lon ? row.Lon.toFixed(5) : '-'}</TableCell>
                          <TableCell align="center">
                            <a
                              href={row.GoogleMap}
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
          ) }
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
        <>
        </>
      )}
      {isNoData ? <div className="ml-4 mt-10">{t("not-found")}</div> : <></>}
    </>
  );
};

export default OverSpeedTimeReportPage;
