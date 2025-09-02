import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

const BookTrackingRouteCreate = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "เมื่อคลิกที่ปุ่มเส้นทาง จะแสดงหน้าจอเส้นทางทางด้านขวามือ ซึ่งจะแสดง Tab ที่ใช้ในการจัดการทั้งหมด 3 Tab ดังนี้"
        },
        {
            text: " - สร้างเส้นทาง ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - รายการเส้นทาง ",
            sx: { marginLeft: "1.5rem" }
        },
        {
            text: " - กำหนดยานยนต์ ",
            sx: { marginLeft: "1.5rem" }
        }
    ];
    const videoId = "3tBntdHIguY";
    return (
        <>
            <BookTemplate
                title="เส้นทาง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteCreate;

