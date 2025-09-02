import { useTranslation } from "react-i18next";
import Requesting from "../loading/Requesting";

interface Props {
    name:
        | "เพิ่มที่มี"
        | "ค้นหา"
        | "ยกเลิก"
        | "ย้อนกลับ"
        | "บันทึก"
        | "ยืนยัน"
        | "เพิ่มใหม่"
        | "เพิ่มโครงสร้าง"
        | "เปลี่ยนแปลงโครงสร้าง"
        | "ดาวน์โหลด"
        | "ย้าย"
        | "ลบ"
        | "คัดลอก"
        | "เปลี่ยนผู้ขับขี่"
        | string;
    disabled?: boolean;
    onClick?: () =>
        | Promise<void>
        | void
        | { payload: undefined; type: "togglePropsPopUp/setTogglePropsDefault" }
        | React.Dispatch<React.SetStateAction<string>>;
    required?: boolean;
    requesting?: boolean;
}

export default function Button({
    name,
    disabled,
    onClick,
    required,
    requesting
}: Props) {
    const { t } = useTranslation();
    return (
        <div className=" w-[100px]">
            <button
                className={` min-h-[40px] w-[100px] rounded-md text-white
        flex justify-center items-center gap-2
        px-2 
        shadow-sm
        hover:saturate-50 
        active:saturate-150 ${
            disabled
                ? "bg-[#D0D0D0]"
                : name == "ค้นหา" ||
                  name == "ย้าย" ||
                  name == "คัดลอก" ||
                  name == "เพิ่มใหม่" ||
                  name == "เพิ่มโครงสร้าง" ||
                  name == "เปลี่ยนแปลงโครงสร้าง" ||
                  name == "เปลี่ยนผู้ขับขี่" ||
                  name
                ? "bg-[#003E51]/80"
                : name == "ย้อนกลับ" || name == "ยกเลิก" || name == "ลบ"
                ? "bg-[#808080]"
                : name == "เพิ่มที่มี"
                ? "bg-[#A88679]"
                : name == "บันทึก" || name == "ยืนยัน" || name == "ดาวน์โหลด"
                ? "bg-[#198754] w-full"
                : ""
        }
        ${
            required
                ? `
              border-[2px] border-red-500
        `
                : ``
        }
        `}
                onClick={onClick}
                disabled={disabled || requesting}
                type="submit"
            >
                {requesting ? <Requesting /> : null}
                {name == "ค้นหา" ? (
                    <>
                        <i className="fa-solid fa-magnifying-glass" />{" "}
                    </>
                ) : (
                    <></>
                )}

                {t(
                    name == "ค้นหา"
                        ? "search"
                        : name == "เพิ่มใหม่"
                        ? "addNew"
                        : name == "บันทึก"
                        ? "save"
                        : name == "ยกเลิก"
                        ? "cancel"
                        : name == "ยืนยัน"
                        ? "confirm"
                        : name == "ย้อนกลับ"
                        ? "back"
                        : name == "เพิ่มที่มี"
                        ? "addExist"
                        : name == "เพิ่มโครงสร้าง"
                        ? "new-structure"
                        : name == "เปลี่ยนแปลงโครงสร้าง"
                        ? "change-structure"
                        : name == "ดาวน์โหลด"
                        ? "download"
                        : name == "คัดลอก"
                        ? "copy"
                        : name == "ย้าย"
                        ? "move"
                        : name == "ลบ"
                        ? "delete"
                        : name == "เปลี่ยนผู้ขับขี่"
                        ? "change-driver"
                        : name
                )}
            </button>
        </div>
    );
}
