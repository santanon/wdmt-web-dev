import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0033 from "assets/images/doc0033.png";
import doc0034 from "assets/images/doc0034.png";
import doc0035 from "assets/images/doc0035.png";
import doc0036 from "assets/images/doc0036.png";
import doc0037 from "assets/images/doc0037.png";
import doc0038 from "assets/images/doc0038.png";
import doc0039 from "assets/images/doc0039.png";
import doc0040 from "assets/images/doc0040.png";
import doc0041 from "assets/images/doc0041.png";
import doc0042 from "assets/images/doc0042.png";
import doc0043 from "assets/images/doc0043.png";
import doc0044 from "assets/images/doc0044.png";
import doc0045 from "assets/images/doc0045.png";
import doc0046 from "assets/images/doc0046.png";
import doc0047 from "assets/images/doc0047.png";

const BookTrackingZoneCreateRadius = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab สร้างโซนใหม่"
        },
        {
            text: "กำหนดรูปแบบ เลือก รัศมี"
        },
        {
            type: "image",
            src: doc0033
        },
        {
            text: "2. เลือก สีของโซน"
        },
        {
            type: "image",
            src: doc0034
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
            src: doc0035
        },
        {
            text: "1.1 พิมพ์ชื่อสถานที่ที่ต้องการค้นหาและเลือกสถานที่ที่ต้องการ",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0036
        },
        {
            text: "1.2 เมื่อเลือกสถานที่แล้ว ระบบจะแสดงตำแหน่งของสถานที่บนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูด รวมทั้งชื่อโซนตามสถานที่ที่เลือก",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0037
        },
        {
            text: "2. Search by Lat/Lng - ค้นหาด้วยตำแหน่งละติจูดและลองจิจูด",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0038
        },
        {
            text: "2.1 กรอกละติจูดและลองจิจูดของสถานที่ที่ต้องการค้นหาและกดปุ่ม Search BY LAT/LNG",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0039
        },
        {
            text: "2.2 ระบบจะแสดงตำแหน่งที่ค้นหาบนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูดของตำแหน่งที่ค้นหา",
            sx: { marginLeft: "2rem" }
        },
        {
            type: "image",
            src: doc0040
        },
        {
            text: "4. ระบุชื่อโซนหรือแก้ไขชื่อโซน (กรณีที่ค้นหาด้วยสถานที่)"
        },
        {
            type: "image",
            src: doc0041
        },
        {
            text: "5. กำหนดรัศมีโดยกดปุ่ม 📍 และนำไปวางตำแหน่งที่ต้องการบนแผนที่โดยคลิกเม้าส์ค้างแล้วลาก"
        },
        {
            text: "เพื่อกำหนดรัศมีที่ต้องการเมื่อได้รัศมีที่ต้องการแล้ว จะแสดงตำแหน่งละติจูดกับลองจิจูดที่กำหนดใหม่ และแสดงขนาดรัศมีให้อัตโนมัติ"
        },
        {
            type: "image",
            src: doc0042
        },
        {
            text: "6. หน่วยความยาว กำหนด Default กิโลเมตร โดยสามารถเปลี่ยนแปลงเป็น เมตร ได้"
        },
        {
            type: "image",
            src: doc0043
        },
        {
            text: "7. เลือก ประเภท ของโซน"
        },
        {
            type: "image",
            src: doc0044
        },
        {
            text: "8. เมื่อกรอกข้อมูลครบถ้วนแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องการลบข้อมูลที่กรอกทั้งหมด กดปุ่ม ล้างข้อมูล"
        },
        {
            text: "หากต้องการลบข้อมูลที่กรอกทั้งหมด กดปุ่ม ล้างข้อมูล"
        },
        {
            type: "image",
            src: doc0045
        },
        {
            text: "9. เมื่อบันทึกสำเร็จ แสดง pop up สร้างโซนสำเร็จ"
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
            src: doc0047
        }
    ];
    const videoId = "IAZwWJzJm2c";
    return (
        <>
            <BookTemplate
                title="สร้างโซนใหม่ กำหนดรูปแบบ: รัศมี"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingZoneCreateRadius;

