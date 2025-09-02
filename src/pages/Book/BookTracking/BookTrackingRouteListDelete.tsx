import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0089 from "assets/images/doc0089.png";
import doc0090 from "assets/images/doc0090.png";
import doc0091 from "assets/images/doc0091.png";

const BookTrackingRouteListDelete = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab รายการเส้นทาง"
        },
        {
            text: "เลือกเส้นทางที่ต้องการลบ กดปุ่ม 🗑️"
        },
        {
            type: "image",
            src: doc0089
        },
        {
            text: "2. แสดง pop up ยืนยันการลบเส้นทางที่เลือก หรือไม่"
        },
        {
            text: "กดปุ่ม ยืนยัน เพื่อทำการลบเส้นทาง"
        },
        {
            text: "หากไม่ต้องการลบเส้นทางกดปุ่ม ยกเลิก"
        },
        {
            type: "image",
            src: doc0090
        },
        {
            text: "3. แสดง pop up ลบเส้นทางสำเร็จ"
        },
        {
            type: "image",
            src: doc0091
        }
    ];
    const videoId = "oAZnrWNy65s";
    return (
        <>
            <BookTemplate
                title="รายการเส้นทาง: ลบเส้นทาง"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteListDelete;

