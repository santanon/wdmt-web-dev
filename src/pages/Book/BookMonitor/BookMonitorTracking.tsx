import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0112 from "assets/images/doc0112.png";
import doc0113 from "assets/images/doc0113.png";
import doc0114 from "assets/images/doc0114.png";
import doc0115 from "assets/images/doc0115.png";
import doc0116 from "assets/images/doc0116.png";
import doc0117 from "assets/images/doc0117.png";

import icon0001 from "assets/images/icon0001.png";
import icon0002 from "assets/images/icon0002.png";
import icon0003 from "assets/images/icon0003.png";

const BookMonitorTracking = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },

        {
            text: "1. ตัวเลือกการมอนิเตอร์ เลือก การติดตาม"
        },
        {
            text: "2. เลือก กลุ่มยานยนต์ ที่ต้องการติดตาม"
        },
        {
            type: "image",
            src: doc0112
        },
        {
            text: "3. ที่ลูกค้า ระบบกรองลูกค้าตามกลุ่มยานยนต์ที่เลือก  *โดยจะเลือกลูกค้าหรือไม่เลือกก็ได้"
        },
        {
            type: "image",
            src: doc0113
        },
        {
            text: "4. เมื่อเลือกเงื่อนไขครบทั้งหมดแล้ว ที่ช่องทะเบียนของแต่ละหน้าจอย่อยทั้ง 4 หน้าจอจะแสดงทะเบียนรถที่อยู่ในกลุ่มยานยนต์ที่เลือก"
        },
        {
            type: "image",
            src: doc0114
        },
        {
            text: "5. สามารถค้นหาทะเบียนรถที่ต้องการได้ โดยพิมพ์เลขทะเบียนรถที่ Dropdown ระบบจะกรองทะเบียนรถที่ตรงกันมาแสดงใน list"
        },
        {
            type: "image",
            src: doc0115
        },
        {
            text: "6. เมื่อเลือกทะเบียนรถในแต่ละหน้าจอย่อย"
        },
        {
            text: "แสดงตำแหน่งรถยนต์บนแผนที่ โดยจะ Refresh หน้าจอทุกๆ 15 วินาที"
        },
        {
            text: "แสดงวันที่และเวลาที่เลือกทะเบียนรถที่มุมบนด้านขวา"
        },
        {
            text: "แสดงรายละเอียดของรถที่เลือก ดังนี้"
        },
        {
            text: " - ทะเบียน",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - สถานที่",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - ความเร็ว",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เหตุการณ์",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - หากเป็นเหตุการณ์ผิดปกติ จะแสดงเป็นตัวหนังสือสีแดง",
            sx: { marginLeft: "2.5rem" }
        },
        {
            type: "image",
            src: doc0116
        },
        {
            type: "subtitle-icon",
            src: icon0001,
            text: "สามารถ Zoom in/Zoom out แผนที่ โดยกดปุ่ม ",
            text2: "ที่มุมขวาล่างของแผนที่"
        },
        {
            type: "subtitle-icon",
            src: icon0002,
            text: "สามารถขยายแผนที่ในหน้าจอย่อยให้เป็น Full screen ได้โดยกดปุ่ม",
            text2: "ที่มุมขวาบนของแผนที่"
        },
        {
            type: "subtitle-icon",
            src: icon0003,
            text: "หากต้องการออกจาก Full screen ให้กดปุ่ม ESC หรือปุ่ม",
            text2: "ที่มุมขวาบนของแผนที่"
        },
        {
            type: "image",
            src: doc0117
        }
    ];
    const videoId = "xpBWuFjVg3k";
    return (
        <>
            <BookTemplate
                title="การติดตาม"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookMonitorTracking;

