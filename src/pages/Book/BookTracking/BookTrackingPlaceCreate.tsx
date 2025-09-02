import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0095 from "assets/images/doc0095.png";
import doc0096 from "assets/images/doc0096.png";
import doc0097 from "assets/images/doc0097.png";
import doc0098 from "assets/images/doc0098.png";
import doc0099 from "assets/images/doc0099.png";
import doc0100 from "assets/images/doc0100.png";
import doc0101 from "assets/images/doc0101.png";
import doc0102 from "assets/images/doc0102.png";
import doc0103 from "assets/images/doc0103.png";
import doc0104 from "assets/images/doc0104.png";

const BookTrackingPlaceCreate = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab สร้างสถานที่"
        },
        {
            text: "ค้นหาสถานที่ โดยกดปุ่ม 🔍 จะแสดง pop up ค้นหาสถานที่ โดยสามารถค้นได้ 2 รูปแบบ"
        },
        {
            text: "1. Search by POI - ค้นหาโดยชื่อสถานที่"
        },
        {
            type: "image",
            src: doc0095
        },
        {
            text: "1.1 พิมพ์ชื่อสถานที่ที่ต้องการค้นหาและเลือกสถานที่ที่ต้องการ"
        },
        {
            type: "image",
            src: doc0096
        },
        {
            text: "1.2 เมื่อเลือกสถานที่ที่ต้องการแล้ว ระบบจะแสดงตำแหน่งที่ค้นหาบนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูด รวมทั้งชื่อสถานที่และ icon ประเภทของสถานที่ให้อัตโนมัติในเบื้องต้น "
        },
        {
            type: "image",
            src: doc0097
        },
        {
            text: "2. Search by Lat/Lng - ค้นหาด้วยตำแหน่งละติจูดและลองจิจูด"
        },
        {
            type: "image",
            src: doc0098
        },
        {
            text: "2.1 กรอกละติจูดและลองจิจูดของสถานที่ที่ต้องการค้นหาและกดปุ่ม Search BY LAT/LNG"
        },
        {
            type: "image",
            src: doc0099
        },
        {
            text: "2.2 ระบบจะแสดงตำแหน่งที่ค้นหาบนแผนที่ พร้อมทั้งกำหนดละติจูดและลองจิจูด รวมทั้งชื่อสถานที่และ icon ประเภทของสถานที่ให้อัตโนมัติในเบื้องต้น"
        },
        {
            type: "image",
            src: doc0100
        },
        {
            text: "2. หากต้องการเลือกกำหนดตำแหน่งของสถานที่บนแผนที่เอง สามารถกดปุ่ม 'ลากเพื่อผักลงแผนที่' จากนั้นคลิกตำแหน่งที่ต้องการกำหนดสถานที่ จะแสดงข้อมูลละติจูดและลองจิจูด"
        },
        {
            text: "3. ระบุชื่อสถานที่หรือแก้ไขชื่อสถานที่ (กรณีที่ค้นหาด้วยสถานที่)"
        },
        {
            type: "image",
            src: doc0101
        },
        {
            text: "4. กำหนด icon ประเภทของสถานที่บนแผนที่ (สามารถเลือกเปลี่ยนได้ที่ประเภทของสถานที่) สามารถกำหนดให้แสดงหรือไม่แสดงสถานที่บนแผนที่ได้จากนั้นกดปุ่ม บันทึก"
        },
        {
            type: "image",
            src: doc0102
        },
        {
            text: "5. แสดง pop up สร้างสถานที่สำเร็จ"
        },
        {
            type: "image",
            src: doc0103
        },
        {
            text: "หากกดไปที่รายชื่อสถานที่ จะเป็นการปิด pop up และแสดง Tab รายการสถานที่"
        },
        {
            type: "image",
            src: doc0104
        }
    ];
    const videoId = "4zIzN_L9fOU";
    return (
        <>
            <BookTemplate
                title="สถานที่: สร้างสถานที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingPlaceCreate;

