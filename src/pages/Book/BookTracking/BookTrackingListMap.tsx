import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0016 from "assets/images/doc0016.png";
import doc0017 from "assets/images/doc0017.png";
import doc0018 from "assets/images/doc0018.png";
import doc0019 from "assets/images/doc0019.png";
import doc0020 from "assets/images/doc0020.png";
import doc0021 from "assets/images/doc0021.png";
import doc0022 from "assets/images/doc0022.png";
import doc0023 from "assets/images/doc0023.png";
import doc0024 from "assets/images/doc0024.png";
import doc0025 from "assets/images/doc0025.png";

const BookTrackingListMap = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. ตัวเลือกการแสดงผล เลือก ข้อมูลยานยนต์และแผนที่ จะแสดงสถานะทั้งหมดที่มีในระบบที่หน้าจอ"
        },
        {
            text: "ด้านซ้ายและแสดงจำนวนรถบนแผนที่ ที่หน้าจอด้านขวา"
        },
        {
            type: "image",
            src: doc0016
        },
        {
            text: "2. เลือกกลุ่มยานยนต์ที่ต้องการดูข้อมูล"
        },
        {
            type: "image",
            src: doc0017
        },
        {
            text: "3. ที่ช่องทะเบียนจะแสดงทะเบียนรถที่อยู่ในกลุ่มยานยนต์ที่เลือก"
        },
        {
            text: "กรอกเลขทะเบียนรถที่ต้องการดูรายละเอียด โดยสามารถเลือกได้มากกว่า 1 ทะเบียน (ใน phase2 จะเพิ่มการค้นหาด้วยเลขตัวถังและ VID ได้)"
        },
        {
            type: "image",
            src: doc0018
        },
        {
            text: "4. เมื่อเลือกทะเบียนรถแล้ว จะแสดงผลลัพธ์จำนวนรถยนต์และตำแหน่งของรถยนต์ในแผนที่ด้านล่าง"
        },
        {
            type: "image",
            src: doc0019
        },
        {
            text: "5. สามารถ Zoom in/Zoom out แผนที่เพื่อดูตำแหน่งของรถยนต์ โดยกดปุ่ม + - ที่มุมขวาล่างของแผนที่"
        },
        {
            type: "image",
            src: doc0020
        },
        {
            text: "6. หากสถานะที่เลือกมีมากกว่า 1 สถานะ สามารถเลื่อนดูสถานะอื่นๆ โดยคลิกปุ่มถัดไป"
        },
        {
            type: "image",
            src: doc0021
        },
        {
            text: "เมื่อเลื่อนสถานะถัดไป จะแสดงสถานะและจำนวนรถที่อยู่ในสถานะบนแผนที่"
        },
        {
            type: "image",
            src: doc0022
        },
        {
            text: "7. ถ้าต้องการเลือกดูสถานะเดียว สามารถเลือกได้ที่ สถานะ"
        },
        {
            type: "image",
            src: doc0023
        },
        {
            text: "เมื่อเลือกสถานะ แล้วจะแสดงสถานะที่เลือกที่ด้านซ้าย และแสดงตำแหน่งรถยนต์ที่อยู่ในสถานะที่เลือกที่ด้านขวา"
        },
        {
            type: "image",
            src: doc0024
        },
        {
            text: "เมื่อเลือกคลิกที่รถยนต์ (หมายเลข1) ในแผนที่จะแสดงรายละเอียดของรถยนต์คันที่เลือก (หมายเลข2)"
        },
        {
            text: "หากต้องการ Copy ละติจูดกับลองจิจูดของสถานที่ กดที่ปุ่ม (หมายเลข3)"
        },
        {
            text: "หากต้องการดูรายละเอียดรถยนต์ในช่องสถานะ สามารถคลิกที่รถยนต์เพื่อดูรายละเอียด (หมายเลข4)"
        },
        {
            type: "image",
            src: doc0025
        }
    ];
    const videoId = "HJXwYIW0cEI";
    return (
        <>
            <BookTemplate
                title="ข้อมูลยานยนต์และแผนที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingListMap;

