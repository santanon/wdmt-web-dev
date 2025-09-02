import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0007 from "assets/images/doc0007.png";

const BookTracking = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `เมื่อเข้าสู่ระบบสำเร็จ แสดงหน้าเมนู การติดตาม เป็นเมนูหลัก`
        },

        {
            text: `ตัวเลือกการแสดงผล มี 3 รูปแบบ`
        },
        {
            text: "1. ข้อมูลยานยนต์"
        },
        {
            text: "2. ข้อมูลยานยนต์และแผนที่"
        },
        {
            text: "3. แผนที่"
        },

        {
            type: "image",
            src: doc0007
        }
    ];
    const videoId = "";
    return (
        <>
            <BookTemplate
                title="การติดตาม (Tracking)"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTracking;

