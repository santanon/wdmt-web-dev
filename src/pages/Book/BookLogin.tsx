import doc0001 from "assets/images/doc0001.png";
import doc0002 from "assets/images/doc0002.png";
import doc0003 from "assets/images/doc0003.png";
import doc0004 from "assets/images/doc0004.png";
import doc0005 from "assets/images/doc0005.png";
import doc0006 from "assets/images/doc0006.png";
import { DocumentBoxConfig } from "./DocumentBox";
import BookTemplate from "./BookTemplate";

const BookLogin = () => {
    const configLogin: DocumentBoxConfig[] = [
        {
            type: "div",
            className: "h-6"
        },
        {
            text: `การเข้าใช้งานระบบ Wonder Matics ด้วย Link: https://gps.wondermatics.co.th`
        },

        {
            text: `ระบบจะแสดงหน้า Login`
        },
        {
            type: "image",
            src: doc0001
        },
        {
            type: "div"
        },
        {
            text: "1. กรอก ชื่อผู้ใช้"
        },
        {
            text: "2. กรอก รหัสผ่าน"
        },
        {
            text: "3. กดปุ่ม ลงชื่อเข้าใช้"
        },
        {
            text: "หากเลือก บันทึกการลงชื่อเข้าใช้ชั่วคราว เมื่อ Log off จากระบบ จะแสดงชื่อผู้ใช้และรหัสผ่านค้างไว้"
        },
        {
            type: "image",
            src: doc0002
        },
        {
            type: "div"
        },
        {
            text: `หากกดปุ่ม 👁 จะเเสดงรหัสผ่านที่การอกรูป`
        },
        {
            type: "image",
            src: doc0003
        },
        {
            type: "div"
        },
        {
            text: `กรณีไม่กรอก ชื่อผู้เข้าใช้งาน หรือ รหัสผ่าน`
        },
        {
            text: `เมื่อกดปุ่ม ลงชื่อเข้าใช้`
        },
        {
            text: `แสดง pop up แจ้งเตือน ข้อมูลไม่ครบ กรุณากรอก ชื่อผู้ใช้ และ รหัสผ่าน`
        },
        {
            type: "image",
            src: doc0004
        },
        {
            type: "div"
        },
        {
            text: `กรณีกรอก ชื่อผู้เข้าใช้งาน หรือ รหัสผ่านผิด`
        },
        {
            text: `เมื่อกดปุ่ม ลงชื่อเข้าใช้`
        },
        {
            text: `แสดง pop up แจ้งเตือน เข้าสู่ระบบไม่สำเร็จ! กรุณาตรวจสอบ ชื่อผู้ใช้ และ รหัสผ่าน`
        },
        {
            type: "image",
            src: doc0005
        },
        {
            type: "div"
        },
        {
            text: `กดปุ่ม ลืมรหัสผ่าน?`
        },
        {
            text: `แสดง pop up กรุณาติดต่อผู้ดูแลระบบ`
        },
        {
            type: "image",
            src: doc0006
        }
    ];
    const videoId = "xM7O0hKNe3U";

    return (
        <>
            <BookTemplate
                title="Login"
                config={configLogin}
                videoId={videoId}
            />
        </>
    );
};

export default BookLogin;

