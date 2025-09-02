import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0070 from "assets/images/doc0070.png";
import doc0071 from "assets/images/doc0071.png";
import doc0072 from "assets/images/doc0072.png";
import doc0073 from "assets/images/doc0073.png";
import doc0074 from "assets/images/doc0074.png";
import doc0075 from "assets/images/doc0075.png";
import doc0076 from "assets/images/doc0076.png";
import doc0077 from "assets/images/doc0077.png";

const BookTrackingRouteCreateRadius = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab สร้างเส้นทาง"
        },
        {
            text: "กำหนดรูปแบบ เลือก ระบุต้นทาง - ปลายทาง"
        },
        {
            type: "image",
            src: doc0070
        },
        {
            text: "2. เลือก สีของเส้นทาง"
        },
        {
            type: "image",
            src: doc0071
        },
        {
            text: "3. ระบุชื่อเส้นทาง"
        },
        {
            type: "image",
            src: doc0072
        },
        {
            text: "4. กำหนดตำแหน่งต้นทาง โดยการกดปุ่ม 📍 "
        },
        {
            text: "แสดงจุด A เป็นตำแหน่งต้นทาง"
        },
        {
            text: "จากนั้นกำหนดตำแหน่งปลายทาง โดยการกดปุ่ม 📍 "
        },
        {
            text: "แสดงจุด B เป็นตำแหน่งปลายทาง"
        },
        {
            text: "แสดงเส้นทางที่ทาง google คำนวณให้ และแสดงละติจูดและลองจิจูดในช่องต้นทางและปลายทาง"
        },
        {
            type: "image",
            src: doc0073
        },
        {
            text: "5. หน่วยความยาว กำหนด Default เป็นกิโลเมตร โดยสามารถเปลี่ยนแปลงได้"
        },
        {
            type: "image",
            src: doc0074
        },
        {
            text: "6. เมื่อกรอกข้อมูลครบถ้วนแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องการลบข้อมูลที่กรอกทั้งหมด กดปุ่ม ล้างข้อมูล"
        },
        {
            text: "หากต้องการยกเลิกและปิดหน้าจอสร้างเส้นทาง กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0075
        },
        {
            text: "7. เมื่อบันทึกสำเร็จ แสดง pop up สร้างเส้นทางสำเร็จ"
        },
        {
            type: "image",
            src: doc0076
        },
        {
            text: "หากกดไปที่รายการเส้นทาง จะเป็นการปิด pop up และแสดง Tab รายการเส้นทาง"
        },
        {
            type: "image",
            src: doc0077
        }
    ];
    const videoId = "pHuDHzQpAWA";
    return (
        <>
            <BookTemplate
                title="สร้างเส้นทาง กำหนดรูปแบบ: ระบุต้นทาง-ปลายทาง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteCreateRadius;

