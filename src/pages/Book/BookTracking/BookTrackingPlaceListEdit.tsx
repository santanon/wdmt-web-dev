import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0105 from "assets/images/doc0105.png";
import doc0106 from "assets/images/doc0106.png";
import doc0107 from "assets/images/doc0107.png";

const BookTrackingPlaceListEdit = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายการสถานที่"
        },
        {
            text: "เลือกสถานที่ที่ต้องการแก้ไข กดปุ่ม 🖍️"
        },
        {
            type: "image",
            src: doc0105
        },
        {
            text: "2. แสดงหน้าแก้ไขสถานที่และทำการแก้ไขข้อมูล"
        },
        {
            text: "เมื่อแก้ไขข้อมูลเรียบร้อยแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องยกเลิกการแก้ไข กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0106
        },
        {
            text: "3. แสดง pop up แก้ไขโซนสำเร็จ"
        },
        {
            type: "image",
            src: doc0107
        }
    ];
    const videoId = "Ur7WMjqWv-8";
    return (
        <>
            <BookTemplate
                title="รายการสถานที่: แก้ไขสถานที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingPlaceListEdit;

