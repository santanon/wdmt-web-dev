import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { Box, Card } from "@mui/material";
import Backdrop from "../Backdrop";
import Divider from "../Table/Divider";
import Button from "../Button/Button";
import Td from "../Table/Td";
import SelectorClassic from "../Input/SelectorClassic";
import InputClassic from "../Input/InputClassic";

import { getUserInfo } from "shared/util/localstorageUtil";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";

interface defaultDataProp {
    type: string,
    description: string,
}
const defaultData: defaultDataProp = {
    type: "",
    description: "",
}

interface UninstallDeviceProp {
    device_id: string | number,
    handleDelete: (e: any, type: string) => void,
    setRemoveReason: (e: any) => void,
}

function UninstallDevice({ device_id, handleDelete, setRemoveReason }: UninstallDeviceProp) {

    const [open, setOpen] = useState(false);
    const [data, setData] = useState<defaultDataProp>(defaultData);
    const [selectOptions, setSelectOptions] = useState<any>([]);

    const { t } = useTranslation();

    useEffect(() => {
        async function init() {
            const token = getUserInfo();
            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_ERP_BASE_URL}/mastercode/select?category=device&class=remove_reason`,
                {
                    headers: {
                        ...headers,
                        Authorization: "Bearer " + token
                    }
                }
            );
            setSelectOptions(res.data.response[0])
        }
        init();
    }, [])

    const handlerSubmit = () => {
        handleDelete({ currentTarget: { id: device_id } }, "device");
        setRemoveReason((prev: any) => ([...prev, {
            device_id: Number(device_id),
            description: data.description ? data.description : selectOptions.find((e: any) => e.code_id == data.type).value,
        }]));
        handleClose();
    }

    const handleClose = () => {
        setData(defaultData);
        setOpen(false);
    };

    const handleChange = (name: string, value: string) => {
        setData((prev: defaultDataProp) => ({
            ...prev,
            [name]: value,
            ...(name === "type" && { description: "" })
        }));
    }

    return (
        <Td hidden={false}>
            <ul className="flex gap-5 text-lg">
                <li onClick={() => setOpen(true)} className="cursor-pointer" title="ลบ">
                    <i className="fa-regular fa-trash-can hover:text-gray-500"></i>
                </li>
            </ul>
            {
                open ? (
                    <Backdrop onCancel={handleClose}>
                        <Card sx={{ padding: "20px", overflow: "visible" }} onClick={(e) => e.stopPropagation()}>
                            <h1>{t("uninstall-device-reason")}</h1>
                            <Box sx={{ marginY: "12px" }}>
                                <Divider title="" />
                            </Box>
                            <div className="grid grid-cols-2 gap-4 my-2">
                                <SelectorClassic
                                    defaultValue={data.type}
                                    label={t("type")}
                                    name="type"
                                    options={selectOptions}
                                    onChange={handleChange}
                                    type="selector"
                                />

                                {data.type == "904" &&
                                    <InputClassic
                                        defaultValue={data.description}
                                        label={t("description")}
                                        placeholder={t("description")}
                                        name="description"
                                        onChange={handleChange}
                                        disabled={data.type != "904"} // 904 คือ code_id ใน WDMT_MasterData..MasterCode > value = อื่นๆ
                                    />
                                }
                            </div>
                            <div className="flex justify-end gap-5 mt-4">
                                <Button
                                    name="ยืนยัน"
                                    onClick={handlerSubmit}
                                    disabled={!data.type ?
                                        true
                                        :
                                        data.type == "904" && data.description == "" // 904 คือ code_id ใน WDMT_MasterData..MasterCode > value = อื่นๆ
                                    }
                                />
                                <Button
                                    name="ยกเลิก"
                                    onClick={handleClose}
                                />
                            </div>
                        </Card>

                    </Backdrop>
                ) : (
                    <></>
                )
            }
        </Td >
    )
}

export default UninstallDevice;