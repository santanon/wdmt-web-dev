import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0152 from "assets/images/doc0152.png";
import doc0153 from "assets/images/doc0153.png";
import doc0154 from "assets/images/doc0154.png";
import doc0155 from "assets/images/doc0155.png";
import doc0156 from "assets/images/doc0156.png";
import doc0157 from "assets/images/doc0157.png";
import doc0158 from "assets/images/doc0158.png";
import doc0159 from "assets/images/doc0159.png";
import doc0160 from "assets/images/doc0160.png";
import doc0161 from "assets/images/doc0161.png";

const BookReportDisobedient = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกรายงาน พฤติกรรมฝ่าฝืน แสดงหน้ารายงานพฤติกรรมฝ่าฝืน`
        },
        {
            type: "image",
            src: doc0152
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0153
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0154
        },
        {
            text: `4. กรอกทะเบียนรถยนต์ที่ต้องการค้นหาที่ช่องทะเบียน โดยทะเบียนรถยนต์จะเป็นทะเบียนรถยนต์ที่อยู่`
        },

        {
            text: `ในกลุ่มรถยนต์ที่เลือก และสามารถค้นหาได้สูงสุด 10 ทะเบียน`
        },
        {
            type: "image",
            src: doc0155
        },
        {
            text: `5. เลือกประเภทเหตุการณ์ที่ต้องการออกรายงาน`
        },
        {
            type: "image",
            src: doc0156
        },
        {
            text: `6. เลือกวันที่และเวลาเริ่มต้น กับ วันที่และเวลาสิ้นสุด โดยสามารถค้นหาข้อมูลย้อนหลังได้ครั้งละ 1 เดือน`
        },
        {
            type: "image",
            src: doc0157
        },
        {
            text: `7. เมื่อเลือกเงื่อนไขค้นหาจนครบ ปุ่มค้นหาจะ Enable ขึ้นมา`
        },
        {
            text: `กดปุ่ม ค้นหา (หมายเลข1)`
        },
        {
            text: `จะแสดงผลลัพธ์การค้นหาที่ด้านล่าง (หมายเลข2)`
        },
        {
            type: "image",
            src: doc0158
        },
        {
            text: `8. กดปุ่ม ส่งออกข้อมูล เพื่อ Export ผลลัพธ์รายงานกิจกรรมการขับขี่`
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
            src: doc0159
        },
        {
            text: `9. เมื่อ Export file สำเร็จจะแสดงรายงานดังรูป`
        },
        {
            text: ` - Excel`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0160
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0161
        }
    ];
    const videoId = "GCK-wnZFIHE";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): พฤติกรรมฝ่าฝืน"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportDisobedient;

