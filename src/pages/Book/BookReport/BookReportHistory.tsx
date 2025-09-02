import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0143 from "assets/images/doc0143.png";
import doc0144 from "assets/images/doc0144.png";
import doc0145 from "assets/images/doc0145.png";
import doc0146 from "assets/images/doc0146.png";
import doc0147 from "assets/images/doc0147.png";
import doc0148 from "assets/images/doc0148.png";
import doc0149 from "assets/images/doc0149.png";
import doc0150 from "assets/images/doc0150.png";
import doc0151 from "assets/images/doc0151.png";

const BookReportHistory = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกรายงาน รายการย้อนหลัง แสดงหน้าค้นหารายการย้อนหลัง`
        },
        {
            type: "image",
            src: doc0143
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0144
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0145
        },
        {
            text: `4. กรอกทะเบียนรถยนต์ที่ต้องการค้นหาที่ช่องทะเบียน โดยทะเบียนรถยนต์จะเป็นทะเบียนรถยนต์ที่อยู่`
        },

        {
            text: `ในกลุ่มรถยนต์ที่เลือก และสามารถค้นหาได้ครั้งละ 1 ทะเบียน`
        },
        {
            type: "image",
            src: doc0146
        },
        {
            text: `5. เลือกวันที่และเวลาเริ่มต้น กับ วันที่และเวลาสิ้นสุด โดยสามารถค้นหาข้อมูลย้อนหลังได้ครั้งละ 1 เดือน`
        },
        {
            type: "image",
            src: doc0147
        },
        {
            text: `6. เมื่อเลือกเงื่อนไขค้นหาจนครบ ปุ่มค้นหาจะ Enable ขึ้นมา`
        },
        {
            text: `กดปุ่ม ค้นหา (หมายเลข1)`
        },
        {
            text: `จะแสดงผลลัพธ์การค้นหาที่ด้านล่าง (หมายเลข2)`
        },
        {
            type: "image",
            src: doc0148
        },
        {
            text: `7. กดปุ่ม ส่งออกข้อมูล เพื่อ Export ผลลัพธ์รายงานกิจกรรมการขับขี่`
        },
        {
            text: `โดยสามารถเลือก Export เป็น`
        },
        {
            text: ` - Excel file`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: ` - PDF file`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0149
        },
        {
            text: `8. เมื่อ Export file สำเร็จจะแสดงรายงานดังรูป`
        },
        {
            text: ` - Excel`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0150
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0151
        }
    ];
    const videoId = "W1d7_owdm2Q";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): รายการย้อนหลัง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportHistory;

