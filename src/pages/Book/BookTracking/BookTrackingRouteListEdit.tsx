import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0086 from "assets/images/doc0086.png";
import doc0087 from "assets/images/doc0087.png";
import doc0088 from "assets/images/doc0088.png";

const BookTrackingRouteListEdit = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายการเส้นทาง"
        },
        {
            text: "เลือกเส้นทางที่ต้องการแก้ไข กดปุ่ม 🖍️"
        },
        {
            type: "image",
            src: doc0086
        },
        {
            text: "2. แสดงหน้าแก้ไขเส้นทางและทำการแก้ไขข้อมูล"
        },
        {
            text: "เมื่อแก้ไขข้อมูลเรียบร้อยแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องยกเลิกการแก้ไข กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0087
        },
        {
            text: "3. แสดง pop up แก้ไขโซนสำเร็จ"
        },
        {
            type: "image",
            src: doc0088
        }
    ];
    const videoId = "qP-duVyNFRU";
    return (
        <>
            <BookTemplate
                title="รายการเส้นทาง: แก้ไขเส้นทาง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteListEdit;

