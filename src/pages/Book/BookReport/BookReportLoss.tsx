import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0136 from "assets/images/doc0136.png";
import doc0137 from "assets/images/doc0137.png";
import doc0138 from "assets/images/doc0138.png";
import doc0139 from "assets/images/doc0139.png";
import doc0140 from "assets/images/doc0140.png";
import doc0141 from "assets/images/doc0141.png";
import doc0142 from "assets/images/doc0142.png";

const BookReportLoss = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `1. เลือกรายงาน การขาดหายของสัญญาณ แสดงหน้าค้นหารายงานการขาดหายของสัญญาณ`
        },
        {
            type: "image",
            src: doc0136
        },
        {
            text: `2. ที่ตัวเลือกการค้นหา`
        },

        {
            text: `เลือกลูกค้าที่ต้องการค้นหา`
        },
        {
            type: "image",
            src: doc0137
        },
        {
            text: `3. เลือก กลุ่มยานยนต์ โดยจะเป็นกลุ่มยานยนต์ของลูกค้าที่เลือก`
        },
        {
            type: "image",
            src: doc0138
        },
        {
            text: `4. กดปุ่ม ค้นหา (หมายเลข1)`
        },

        {
            text: `จะแสดงผลลัพธ์การค้นหาที่ด้านล่าง (หมายเลข2)`
        },
        {
            type: "image",
            src: doc0139
        },

        {
            text: `5. กดปุ่ม ส่งออกข้อมูล เพื่อ Export ผลลัพธ์รายงานกิจกรรมการขับขี่`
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
            src: doc0140
        },
        {
            text: `6. เมื่อ Export file สำเร็จจะแสดงรายงานดังรูป`
        },
        {
            text: ` - Excel`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0141
        },
        {
            text: ` - PDF`,
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0142
        }
    ];
    const videoId = "LiC7Ssk-FqY";
    return (
        <>
            <BookTemplate
                title="รายงาน (Report): การขาดหายของสัญญาณ"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookReportLoss;

