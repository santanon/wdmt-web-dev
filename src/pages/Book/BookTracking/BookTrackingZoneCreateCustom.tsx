import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0046 from "assets/images/doc0046.png";
import doc0048 from "assets/images/doc0048.png";
import doc0049 from "assets/images/doc0049.png";
import doc0050 from "assets/images/doc0050.png";
import doc0051 from "assets/images/doc0051.png";
import doc0052 from "assets/images/doc0052.png";
import doc0053 from "assets/images/doc0053.png";
import doc0054 from "assets/images/doc0054.png";
import doc0055 from "assets/images/doc0055.png";
import doc0056 from "assets/images/doc0056.png";
import doc0057 from "assets/images/doc0057.png";
import doc0058 from "assets/images/doc0058.png";
import doc0059 from "assets/images/doc0059.png";
import doc0060 from "assets/images/doc0060.png";

const BookTrackingZoneCreateCustom = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab สร้างโซนใหม่"
        },
        {
            text: "กำหนดรูปแบบ เลือก กำหนดเอง"
        },
        {
            type: "image",
            src: doc0048
        },
        {
            text: "2. เลือก สีของโซน"
        },
        {
            type: "image",
            src: doc0049
        },
        {
            text: "3. หากต้องการค้นหาตำแหน่งละติจูดและลองติจูด โดยกดปุ่ม 🔍  จะแสดง pop up ค้นหาสถานที่ โดยสามารถค้นได้ 2 รูปแบบ"
        },

        {
            text: "1. Search by POI - ค้นหาโดยชื่อสถานที่",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0050
        },
        {
            text: "1.1 พิมพ์ชื่อสถานที่ที่ต้องการค้นหาและเลือกสถานที่ที่ต้องการ",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0051
        },
        {
            text: "1.2 เมื่อเลือกสถานที่แล้ว ระบบจะแสดงตำแหน่งของสถานที่บนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูด รวมทั้งชื่อโซนตามสถานที่ที่เลือก",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0052
        },
        {
            text: "2. Search by Lat/Lng - ค้นหาด้วยตำแหน่งละติจูดและลองจิจูด",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0053
        },
        {
            text: "2.1 กรอกละติจูดและลองจิจูดของสถานที่ที่ต้องการค้นหาและกดปุ่ม Search BY LAT/LNG",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0054
        },
        {
            text: "2.2 ระบบจะแสดงตำแหน่งที่ค้นหาบนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูดของตำแหน่งที่ค้นหา",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0055
        },
        {
            text: "4. ระบุชื่อโซนหรือแก้ไขชื่อโซน (กรณีที่ค้นหาด้วยสถานที่)"
        },
        {
            type: "image",
            src: doc0056
        },
        {
            text: `5. กำหนดพิกัดละติจูดและลองจิจูด โดยการคลิกที่ปุ่ม 'สร้างพิกัดบนแผนที่' `
        },
        {
            text: "จากนั้นคลิกตำแหน่งที่ต้องการบนแผนที่ โดยคลิกตำแหน่งในแต่ละจุดที่ต้องการหนดโซนบนแผนที่"
        },
        {
            text: "เมื่อได้โซนที่ต้องการแล้ว จะแสดงตำแหน่งละติจูดกับลองจิจูดในช่อง ตำแหน่งที่บันทึกได้"
        },
        {
            text: `หากต้องการลบโซนที่วาดบนแผนที่กดที่ปุ่ม 'ลบโซนที่วาด' `
        },
        {
            type: "image",
            src: doc0057
        },
        {
            text: "6. เลือก ประเภท ของโซน"
        },
        {
            type: "image",
            src: doc0058
        },
        {
            text: "7. เมื่อกรอกข้อมูลครบถ้วนแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องการลบข้อมูลที่กรอกทั้งหมด กดปุ่ม ล้างข้อมูล"
        },
        {
            text: "หากต้องการยกเลิกและปิดหน้าจอสร้างโซน กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0059
        },
        {
            text: "8. เมื่อบันทึกสำเร็จ แสดง pop up สร้างโซนสำเร็จ"
        },
        {
            type: "image",
            src: doc0046
        },
        {
            text: "หากกดไปที่รายชื่อโซน จะเป็นการปิด pop up และแสดง Tab รายชื่อโซน"
        },
        {
            type: "image",
            src: doc0060
        }
    ];
    const videoId = "tRQ5NS5MDkQ";
    return (
        <>
            <BookTemplate
                title="สร้างโซนใหม่ กำหนดรูปแบบ: กำหนดเอง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingZoneCreateCustom;

