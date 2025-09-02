import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0118 from "assets/images/doc0118.png";
import doc0119 from "assets/images/doc0119.png";
import doc0120 from "assets/images/doc0120.png";
import doc0121 from "assets/images/doc0121.png";
import doc0122 from "assets/images/doc0122.png";
import doc0123 from "assets/images/doc0123.png";
import doc0124 from "assets/images/doc0124.png";
import doc0125 from "assets/images/doc0125.png";

import icon0004 from "assets/images/icon0004.png";
import icon0005 from "assets/images/icon0005.png";
import icon0006 from "assets/images/icon0006.png";
import icon0007 from "assets/images/icon0007.png";
import icon0008 from "assets/images/icon0008.png";
import icon0009 from "assets/images/icon0009.png";
import icon0010 from "assets/images/icon0010.png";
import icon0011 from "assets/images/icon0011.png";
import icon0012 from "assets/images/icon0012.png";
import icon0013 from "assets/images/icon0013.png";
import icon0014 from "assets/images/icon0014.png";

const BookMonitorHistory = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },

        {
            text: "1. ตัวเลือกการมอนิเตอร์ เลือก ดูย้อนหลัง"
        },
        {
            text: "2. เลือก กลุ่มยานยนต์ ที่ต้องการดูย้อนหลัง"
        },
        {
            type: "image",
            src: doc0118
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "3. เมื่อเลือกกลุ่มยานยนต์แล้ว ระบบแสดงทะเบียนรถยนต์ที่อยู่ในกลุ่มยานยนต์ที่เลือกในช่องผลลัพธ์"
        },
        {
            type: "subtitle-icon",
            text: "ที่ Dropdown ลูกค้า ระบบกรองลูกค้าตามกลุ่มยานยนต์ที่เลือก",
            text2: "*โดยจะเลือกลูกค้าหรือไม่เลือกก็ได้",
            sx2: { color: "red" }
        },
        {
            type: "image",
            src: doc0119
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "4. ค้นหาเลขทะเบียนรถที่ช่องค้นหา"
        },
        {
            text: "เลือกทะเบียนรถที่ต้องการดูรายละเอียด จะแสดงทะเบียนรถที่เลือกที่ข้อมูลยานยนต์"
        },
        {
            text: "เลือก วันที่/เวลาเริ่มต้น และวันที่/เวลาสิ้นสุด"
        },
        {
            text: "ปุ่มค้นหาจะ Enable จากนั้นกดปุ่มค้นหา"
        },
        {
            type: "image",
            src: doc0120
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "5. ระบบแสดงรายละเอียดข้อมูลย้อนหลัง โดยจะแสดงรูปแบบการ View เส้นทางการใช้งานเป็น Default"
        },
        {
            type: "image",
            src: doc0121
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "6. ที่รายละเอียด แสดงข้อมูลสถานะ วันที่ เวลาและตำแหน่งของรถยนต์ในแต่ละช่วงเวลา"
        },
        {
            text: "เมื่อเลือกดูที่รายละเอียด จะแสดงข้อมูลยานยนต์ ดังนี้"
        },
        {
            text: " - ทะเบียน",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - คนขับ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เบอร์โทร",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เลขไมล์",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - ความเร็ว",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - ความเร็วเฉลี่ย",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เหตุการณ์",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เชื้อเพลิง",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - อุณหภูมิ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - สถานที่",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            type: "subtitle-icon",
            src: icon0004,
            text: "หากต้องการ Copy ละติจูดกับลองจิจูดของสถานที่ กดที่ปุ่ม "
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            type: "image",
            src: doc0122
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "สามารถเล่นย้อนหลังของรายการรถยนต์ที่เลือก ด้วยการกดปุ่มต่างๆ ดังนี้"
        },
        {
            type: "subtitle-icon",
            src: icon0005,
            text: " - ปุ่ม",
            text2: "สำหรับกำหนดความเร็วในการเล่นรายการย้อนหลัง โดยจะมีความเร็ว x1, x2, x3, x4",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0006,
            text: " - ปุ่ม",
            text2: "สำหรับกดเล่นรายการย้อนหลัง",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0007,
            text: " - ปุ่ม",
            text2: "สำหรับหยุดชั่วคราวหากมีการกดเล่นรายการย้อนหลัง",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0008,
            text: " - ปุ่ม",
            text2: "สำหรับย้อนหลังไปยังตำแหน่งของรถก่อนหน้า",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0009,
            text: " - ปุ่ม",
            text2: "สำหรับเดินหน้าไปยังตำแหน่งของรถถัดไป",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "7. หากต้องการเปลี่ยนดูความเร็วย้อนหลังของรถยนต์ สามารถเลือกรูปแบบการ View ได้ที่ความเร็ว"
        },
        {
            type: "subtitle-icon",
            src: icon0010,
            text: " ",
            text2: "แสดงความเร็วปกติ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0011,
            text: " ",
            text2: "แสดงความเร็วเกินกำหนด",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0123
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "8. หากต้องการเปลี่ยนดูอุณหภูมิย้อนหลังของรถยนต์ สามารถเลือกรูปแบบการ View ได้ที่อุณหภูมิ"
        },
        {
            type: "subtitle-icon",
            src: icon0012,
            text: " ",
            text2: "แสดงอุณหภูมิปกติ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0013,
            text: " ",
            text2: "แสดงอุณหภูมิสูง",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "subtitle-icon",
            src: icon0014,
            text: " ",
            text2: "แสดงอุณหภูมิสูง",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0124
        },
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "9. หากค้นหาข้อมูลย้อนหลังแล้วไม่พบข้อมูลจะแสดง popup แจ้งเตือนดังรูป"
        },
        {
            type: "image",
            src: doc0125
        }
    ];
    const videoId = "zXRGbhCOljs";
    return (
        <>
            <BookTemplate
                title="การดูย้อนหลัง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookMonitorHistory;

