import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0061 from "assets/images/doc0061.png";
import doc0062 from "assets/images/doc0062.png";
import doc0063 from "assets/images/doc0063.png";

const BookTrackingZoneListEdit = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายชื่อโซน"
        },
        {
            text: "เลือกโซนที่ต้องการแก้ไข กดปุ่ม 🖍️"
        },
        {
            type: "image",
            src: doc0061
        },
        {
            text: "2. แสดงหน้าแก้ไขรายชื่อโซนและทำการแก้ไขข้อมูล"
        },
        {
            text: "เมื่อแก้ไขข้อมูลเรียบร้อยแล้ว กดปุ่ม บันทึก"
        },
        {
            text: "หากต้องยกเลิกการแก้ไข กดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0062
        },
        {
            text: "3. แสดง pop up แก้ไขโซนสำเร็จ"
        },
        {
            type: "image",
            src: doc0063
        }
    ];
    const videoId = "KMa7C32A9QQ";
    return (
        <>
            <BookTemplate
                title="รายชื่อโซน: แก้ไขโซน"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingZoneListEdit;

