import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0032 from "assets/images/doc0032.png";
const BookTrackingZoneCreate = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "เมื่อคลิกที่ปุ่มโซน จะแสดงหน้าจอโซนทางด้านขวามือ ซึ่งจะแสดง Tab ที่ใช้ในการจัดการโซนทั้งหมด 3 Tab ดังนี้"
        },
        {
            text: " - สร้างโซนใหม่ ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - รายชื่อโซน ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - กำหนดยานยนต์ ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            type: "image",
            src: doc0032
        }
    ];
    const videoId = "txI0N1SSLd4";
    return (
        <>
            <BookTemplate title="โซน" config={configLogin} videoId={videoId} />
        </>
    );
};

export default BookTrackingZoneCreate;

