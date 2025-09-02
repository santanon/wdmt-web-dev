import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0171 from "assets/images/doc0171.png";
import doc0172 from "assets/images/doc0172.png";
import doc0173 from "assets/images/doc0173.png";
import doc0174 from "assets/images/doc0174.png";
import doc0175 from "assets/images/doc0175.png";
import doc0176 from "assets/images/doc0176.png";
import doc0177 from "assets/images/doc0177.png";
import doc0178 from "assets/images/doc0178.png";
import doc0179 from "assets/images/doc0179.png";

const BookReportTemperature = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกรายงาน อุณหภูมิ แสดงหน้ารายงานอุณหภูมิ`
        },
        {
            type: "image",
            src: doc0171
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0172
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0173
        },
        {
            text: `4. กรอกทะเบียนรถยนต์ที่ต้องการค้นหาที่ช่องทะเบียน โดยทะเบียนรถยนต์จะเป็นทะเบียนรถยนต์ที่อยู่`
        },

        {
            text: `ในกลุ่มรถยนต์ที่เลือก และสามารถค้นหาได้ครั้งละ 1 ทะเบียน`
        },
        {
            type: "image",
            src: doc0174
        },
        {
            text: `5. เลือกวันที่และเวลาเริ่มต้น กับ วันที่และเวลาสิ้นสุด โดยสามารถค้นหาข้อมูลย้อนหลังได้ครั้งละ 1 เดือน`
        },
        {
            type: "image",
            src: doc0175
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
            src: doc0176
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
            src: doc0177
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
            src: doc0178
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0179
        }
    ];
    const videoId = "09lFKuOqSDU";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): อุณหภูมิ"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportTemperature;

