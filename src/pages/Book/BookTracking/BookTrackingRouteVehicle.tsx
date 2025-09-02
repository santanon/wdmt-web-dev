import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0092 from "assets/images/doc0092.png";
import doc0093 from "assets/images/doc0093.png";
import doc0094 from "assets/images/doc0094.png";

const BookTrackingRouteVehicle = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: "1. เลือก Tab กำหนดยานยนต์"
        },
        {
            text: "เลือกเส้นทางที่ต้องการกำหนดยานยนต์"
        },
        {
            type: "image",
            src: doc0092
        },
        {
            text: "2. เลือกรถยนต์ที่ต้องการ โดยรถยนต์ที่แสดงจะเป็นรถยนต์ที่อยู่ในกลุ่มยานยนต์ที่เลือก โดย"
        },
        {
            text: "สามารถกำหนดรถยนต์ในโซนที่เลือกได้สูงสุด 10 คัน "
        },
        {
            text: "หากไม่ต้องการลบโซนกดปุ่ม ยกเลิกจากนั้นกดปุ่ม บันทึก"
        },
        {
            type: "image",
            src: doc0093
        },
        {
            text: "3. แสดง pop up อัพเดตสำเร็จ"
        },
        {
            text: "กดปุ่ม ตกลง เพื่อปิด pop up"
        },
        {
            type: "image",
            src: doc0094
        }
    ];
    const videoId = "O4suV9-dEDU";
    return (
        <>
            <BookTemplate
                title="กำหนดยานยนต์"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingRouteVehicle;

