import BookTemplate from "../BookTemplate";
import { DocumentBoxConfig } from "../DocumentBox";
import doc0008 from "assets/images/doc0008.png";
import doc0009 from "assets/images/doc0009.png";
import doc0010 from "assets/images/doc0010.png";
import doc0011 from "assets/images/doc0011.png";
import doc0012 from "assets/images/doc0012.png";
import doc0013 from "assets/images/doc0013.png";
import doc0014 from "assets/images/doc0014.png";
import doc0015 from "assets/images/doc0015.png";

const BookTrackingList = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },

        {
            text: "1. ตัวเลือกการแสดงผล เลือก ข้อมูลยานยนต์"
        },
        {
            type: "image",
            src: doc0008
        },
        {
            text: "2. เลือกกลุ่มยานยนต์ที่ต้องการดูข้อมูล"
        },
        {
            type: "image",
            src: doc0009
        },
        {
            text: `3. ที่ช่องทะเบียนจะแสดงทะเบียนรถที่อยู่ในกลุ่มยานยนต์ที่เลือก`
        },
        {
            text: `กรอกเลขทะเบียนรถที่ต้องการดูรายละเอียด โดยสามารถเลือกทะเบียนได้สูงสุด 10 ทะเบียน`
        },
        {
            text: `(ใน phase2 จะเพิ่มการค้นหาด้วยเลขตัวถังและ VID ได้)`
        },
        {
            type: "image",
            src: doc0010
        },
        {
            text: "4. เมื่อเลือกทะเบียนรถแล้ว ระบบจะแสดงสถานะของรถในช่องผลลัพธ์ด้านล่าง"
        },
        {
            type: "image",
            src: doc0011
        },
        {
            text: "5. หากต้องการดูเฉพาะสถานะที่ต้องการตรวจสอบ สามารถเลือกได้ที่ สถานะ"
        },
        {
            type: "image",
            src: doc0012
        },
        {
            text: "6. เมื่อเลือกสถานะแล้วจะแสดงผลลัพธ์ด้านล่าง หากสถานะที่เลือกเป็นสถานะเดี่ยว จะแสดงผลลัพธ์"
        },
        {
            text: "ทั้งหมดแบบไม่แบ่ง Column"
        },
        {
            type: "image",
            src: doc0013
        },
        {
            text: "หากสถานะที่เลือกมีมากกว่า 1 สถานะ จะแสดงผลลัพธ์แบ่งเป็น Column ตามสถานะ"
        },
        {
            type: "image",
            src: doc0014
        },
        {
            text: "7. เมื่อคลิกที่รถยนต์จะแสดงรายละเอียดของรถยนต์"
        },
        {
            type: "image",
            src: doc0015
        }
    ];
    const videoId = "9Sc0Nd-f3ks";
    return (
        <>
            <BookTemplate
                title="ข้อมูลยานยนต์"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookTrackingList;

