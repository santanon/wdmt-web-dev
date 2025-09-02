import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0126 from "assets/images/doc0126.png";
import doc0127 from "assets/images/doc0127.png";
import doc0128 from "assets/images/doc0128.png";
import doc0129 from "assets/images/doc0129.png";
import doc0130 from "assets/images/doc0130.png";
import doc0131 from "assets/images/doc0131.png";
import doc0132 from "assets/images/doc0132.png";
import doc0133 from "assets/images/doc0133.png";
import doc0134 from "assets/images/doc0134.png";
import doc0135 from "assets/images/doc0135.png";

const BookReportActivity = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกเมนู รายงาน (หมายเลข1)`
        },

        {
            text: `เลือกรายงาน กิจกรรมการขับขี่ (หมายเลข2) แสดงหน้ารายงานกิจกรรมการขับขี่`
        },
        {
            type: "image",
            src: doc0126
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0127
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0128
        },
        {
            text: `4. กรอกทะเบียนรถยนต์ที่ต้องการค้นหาที่ช่องทะเบียน โดยทะเบียนรถยนต์จะเป็นทะเบียนรถยนต์ที่อยู่`
        },

        {
            text: `ในกลุ่มรถยนต์ที่เลือก และสามารถค้นหาได้สูงสุด 10 ทะเบียน`
        },
        {
            type: "image",
            src: doc0129
        },
        {
            text: `5. เลือกประเภทเหตุการณ์ที่ต้องการออกรายงาน`
        },
        {
            type: "image",
            src: doc0130
        },
        {
            text: `6. เลือกวันที่และเวลาเริ่มต้น กับ วันที่และเวลาสิ้นสุด โดยสามารถค้นหาข้อมูลย้อนหลังได้ครั้งละ 1 เดือน`
        },
        {
            type: "image",
            src: doc0131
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
            src: doc0132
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
            src: doc0133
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
            src: doc0134
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0135
        }
    ];
    const videoId = "-m0rxt0aUD8";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): กิจกรรมการขับขี่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportActivity;

