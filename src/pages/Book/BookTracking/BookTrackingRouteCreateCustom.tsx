import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0078 from "assets/images/doc0078.png";
import doc0079 from "assets/images/doc0079.png";
import doc0080 from "assets/images/doc0080.png";
import doc0081 from "assets/images/doc0081.png";
import doc0082 from "assets/images/doc0082.png";
import doc0083 from "assets/images/doc0083.png";
import doc0084 from "assets/images/doc0084.png";
import doc0085 from "assets/images/doc0085.png";

const BookTrackingRouteCreateCustom = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab สร้างเส้นทาง"
        },
        {
            text: "กำหนดรูปแบบ เลือก กำหนดเอง"
        },
        {
            type: "image",
            src: doc0078
        },
        {
            text: "2. เลือก สีของเส้นทาง"
        },
        {
            type: "image",
            src: doc0079
        },
        {
            text: "3. ระบุชื่อเส้นทาง"
        },
        {
            type: "image",
            src: doc0080
        },
        {
            text: "4. กำหนดตำแหน่งต้นทาง โดยการกดปุ่ม 'วาดเส้นทางบนแผนที่' "
        },
        {
            text: "จากนั้นคลิกตำแหน่งที่ต้องการบนแผนที่ โดยคลิกตำแหน่งในแต่ละจุดที่ต้องการหนดเส้นทางบนแผนที่"
        },
        {
            text: "เมื่อได้เส้นทางที่ต้องการแล้ว"
        },

        {
            text: " - แสดงตำแหน่งละติจูดกับลองจิจูดในช่อง ตำแหน่งที่บันทึกได้",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - แสดงระยะทางโดยประมาณ",
            sx: { marginLeft: "1.5rem" }
        },

        {
            type: "image",
            src: doc0081
        },
        {
            text: "5. หน่วยความยาว กำหนด Default เป็นกิโลเมตร โดยสามารถเปลี่ยนแปลงได้"
        },
        {
            type: "image",
            src: doc0082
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
            src: doc0083
        },
        {
            text: "7. เมื่อบันทึกสำเร็จ แสดง pop up สร้างเส้นทางสำเร็จ"
        },
        {
            type: "image",
            src: doc0084
        },
        {
            text: "หากกดไปที่รายการเส้นทาง จะเป็นการปิด pop up และแสดง Tab รายการเส้นทาง"
        },
        {
            type: "image",
            src: doc0085
        }
    ];
    const videoId = "0eU145AIYYs";
    return (
        <>
            <BookTemplate
                title="สร้างเส้นทาง กำหนดรูปแบบ: กำหนดเอง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteCreateCustom;

