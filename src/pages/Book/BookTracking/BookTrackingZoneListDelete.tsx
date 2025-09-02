import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0064 from "assets/images/doc0064.png";
import doc0065 from "assets/images/doc0065.png";
import doc0066 from "assets/images/doc0066.png";

const BookTrackingZoneListDelete = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายชื่อโซน"
        },
        {
            text: "เลือกโซนที่ต้องการลบ กดปุ่ม 🗑️"
        },
        {
            type: "image",
            src: doc0064
        },
        {
            text: "2. แสดง pop up ยืนยันการลบโซนที่เลือก หรือไม่"
        },
        {
            text: "กดปุ่ม ยืนยัน เพื่อทำการลบโซน"
        },
        {
            text: "หากไม่ต้องการลบโซนกดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0065
        },
        {
            text: "3. แสดง pop up ลบโซนสำเร็จ"
        },
        {
            type: "image",
            src: doc0066
        }
    ];
    const videoId = "aGldRFjrs_k";
    return (
        <>
            <BookTemplate
                title="รายชื่อโซน: ลบโซน"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingZoneListDelete;

