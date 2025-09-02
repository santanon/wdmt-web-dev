import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0108 from "assets/images/doc0108.png";
import doc0109 from "assets/images/doc0109.png";
import doc0110 from "assets/images/doc0110.png";

const BookTrackingPlaceListDelete = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายการสถานที่"
        },
        {
            text: "เลือกสถานที่ที่ต้องการลบ กดปุ่ม 🗑️"
        },
        {
            type: "image",
            src: doc0108
        },
        {
            text: "2. แสดง pop up ยืนยันการลบสถานที่ที่เลือก หรือไม่"
        },
        {
            text: "กดปุ่ม ยืนยัน เพื่อทำการลบโซน"
        },
        {
            text: "หากไม่ต้องการลบสถานที่กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0109
        },
        {
            text: "3. แสดง pop up ลบสถานที่สำเร็จ"
        },
        {
            type: "image",
            src: doc0110
        }
    ];
    const videoId = "Zan0GJ7R2fE";
    return (
        <>
            <BookTemplate
                title="รายการสถานที่: ลบสถานที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingPlaceListDelete;

