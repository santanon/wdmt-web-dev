import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

const BookTrackingPlace = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "เมื่อคลิกที่ปุ่มสถานที่ จะแสดงหน้าจอสถานที่ทางด้านขวามือ ซึ่งจะแสดง Tab ที่ใช้ในการจัดการสถานที่ทั้งหมด 2 Tab ดังนี้"
        },
        {
            text: " - สร้างสถานที่ ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - รายการสถานที่ ",
            sx: { marginLeft: "1.5rem" }
        }
    ];
    const videoId = "qfepqK9IlhI";
    return (
        <>
            <BookTemplate
                title="สถานที่"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingPlace;

