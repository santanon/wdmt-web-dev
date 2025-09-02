import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0162 from "assets/images/doc0162.png";
import doc0163 from "assets/images/doc0163.png";
import doc0164 from "assets/images/doc0164.png";
import doc0165 from "assets/images/doc0165.png";
import doc0166 from "assets/images/doc0166.png";
import doc0167 from "assets/images/doc0167.png";
import doc0168 from "assets/images/doc0168.png";
import doc0169 from "assets/images/doc0169.png";
import doc0170 from "assets/images/doc0170.png";

const BookReportSwipingDriverLicense = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกรายงาน การรูดใบขับขี่ แสดงหน้ารายงานการรูดใบขับขี่`
        },
        {
            type: "image",
            src: doc0162
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0163
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0164
        },
        {
            text: `4. กรอกทะเบียนรถยนต์ที่ต้องการค้นหาที่ช่องทะเบียน โดยทะเบียนรถยนต์จะเป็นทะเบียนรถยนต์ที่อยู่`
        },

        {
            text: `ในกลุ่มรถยนต์ที่เลือก และสามารถค้นหาได้สูงสุด 10 ทะเบียน`
        },
        {
            type: "image",
            src: doc0165
        },
        {
            text: `5. เลือกวันที่และเวลาเริ่มต้น กับ วันที่และเวลาสิ้นสุด โดยสามารถค้นหาข้อมูลย้อนหลังได้ครั้งละ 1 เดือน`
        },
        {
            type: "image",
            src: doc0166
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
            src: doc0167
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
            src: doc0168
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
            src: doc0169
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0170
        }
    ];
    const videoId = "If-UDFZ-mGs";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): การรูดใบขับขี่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportSwipingDriverLicense;

