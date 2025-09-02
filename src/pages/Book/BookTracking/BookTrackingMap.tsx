import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0026 from "assets/images/doc0026.png";
import doc0027 from "assets/images/doc0027.png";
import doc0028 from "assets/images/doc0028.png";
import doc0029 from "assets/images/doc0029.png";
import doc0030 from "assets/images/doc0030.png";
import doc0031 from "assets/images/doc0031.png";

const BookTrackingMap = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. ตัวเลือกการแสดงผล เลือก แผนที่ จะแสดงแผนที่และปุ่ม 3 ปุ่ม ดังนี้"
        },
        {
            text: " - โซน ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - เส้นทาง ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - สถานที่ ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0026
        },
        {
            text: "2. เลือกกลุ่มยานยนต์ที่ต้องการดูข้อมูล"
        },
        {
            type: "image",
            src: doc0027
        },
        {
            text: "จะแสดงจำนวนรถยนต์ที่อยู่ในกลุ่มยานยนต์ที่เลือกบนแผนที่"
        },
        {
            type: "image",
            src: doc0028
        },
        {
            text: "สามารถ Zoom in/Zoom out แผนที่ โดยกดปุ่ม + - ที่มุมขวาล่างของแผนที่ (หมายเลข1)"
        },
        {
            text: "เมื่อเลือกคลิกที่รถยนต์ (หมายเลข2) ในแผนที่จะแสดงรายละเอียดของรถยนต์คันที่เลือก (หมายเลข3)"
        },
        {
            text: "หากต้องการ Copy ละติจูดกับลองจิจูดของสถานที่ กดที่ปุ่ม (หมายเลข4)"
        },
        {
            type: "image",
            src: doc0029
        },
        {
            text: "3. หากต้องการดูตำแหน่งรถยนต์บนแผนที่ โดยแยกตามสถานะ เลือกที่ สถานะ"
        },
        {
            type: "image",
            src: doc0030
        },
        {
            text: "เมื่อเลือกสถานะแล้ว ระบบจะแสดงรถยนต์บนแผนที่ตามสถานะที่เลือก"
        },
        {
            type: "image",
            src: doc0031
        }
    ];
    const videoId = "x_Lj7GqY938";
    return (
        <>
            <BookTemplate
                title="แผนที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingMap;

