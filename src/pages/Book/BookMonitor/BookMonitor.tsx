import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";

import doc0111 from "assets/images/doc0111.png";

const BookMonitor = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `เลือกเมนู มอนิเตอร์ แสดงหน้า มอนิเตอร์ พร้อมกับหน้าจอย่อย 4 หน้าจอ`
        },

        {
            text: `ตัวเลือกการมอนิเตอร์ มี 2 รูปแบบ`
        },
        {
            text: "1. การติดตาม"
        },
        {
            text: "2. ดูย้อนหลัง"
        },
        {
            type: "image",
            src: doc0111
        }
    ];
    const videoId = "";
    return (
        <>
            <BookTemplate
                title="มอนิเตอร์ (Monitor)"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookMonitor;

