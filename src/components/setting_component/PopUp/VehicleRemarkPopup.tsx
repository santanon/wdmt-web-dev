import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { setVehicleRemarkNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayVehicleRemarkInteract } from "store/setting_slice/displaySlice";
import { v4 as uuidv4 } from "uuid";

import { Box, Card } from "@mui/material";
import Divider from "../Table/Divider";
import Button from "../Button/Button";
import Backdrop from "../Backdrop";
import SelectorClassic from "../Input/SelectorClassic";
import InputClassic from "../Input/InputClassic";

import { getUserInfo } from "shared/util/localstorageUtil";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";

interface defaultDataProp {
    type: string,
    remark: string,
    remark_date: string,
}
const defaultData: defaultDataProp = {
    type: "",
    remark: "",
    remark_date: (new Date()).toISOString().split('T')[0],
}

export default function VehicleRemarkPopup() {

    const [open, setOpen] = useState(false);
    const [data, setData] = useState<defaultDataProp>(defaultData);
    const [selectOptions, setSelectOptions] = useState<any>([]);

    const { t } = useTranslation();

    const dispatch = useDispatch();

    useEffect(() => {
        async function init() {
            const token = getUserInfo();
            const res = await axiosBaseInstance.get(
                `${import.meta.env.VITE_ERP_BASE_URL}/mastercode/select?category=vehicle&class=remark`,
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

    const handlerSubmit = () => {
        const vehicleRemarkId: string = uuidv4();

        dispatch(setVehicleRemarkNew({
            vehicle_remark_id: vehicleRemarkId,
            remark: data.remark ? data.remark : selectOptions.find((e: any) => e.code_id == data.type).value,
            remark_date: data.remark_date,
        }))
        dispatch(setDisplayVehicleRemarkInteract({
            vehicle_remark_id: vehicleRemarkId,
            remark: data.remark ? data.remark : selectOptions.find((e: any) => e.code_id == data.type).value,
            remark_date: data.remark_date,
        }))

        handleClose();
    }

    return (
        <div>
            <Button name="เพิ่มใหม่" onClick={() => setOpen(true)} />
            {open ?
                <Backdrop onCancel={handleClose}>
                    <Card sx={{ padding: "20px", overflow: "visible" }} onClick={(e) => e.stopPropagation()}>
                        <h1>{t("vehicle_remark")}</h1>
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
                            <InputClassic
                                defaultValue={data.remark_date}
                                label={t("date")}
                                placeholder={t("date")}
                                name="remark_date"
                                onChange={handleChange}
                                type="date"
                            />
                            {data.type == "911" &&
                                <InputClassic
                                    defaultValue={data.remark}
                                    label={t("remark")}
                                    placeholder={t("remark")}
                                    name="remark"
                                    onChange={handleChange}
                                    disabled={data.type != "911"} // 911 คือ code_id ใน WDMT_MasterData..MasterCode > value = อื่นๆ
                                />
                            }
                        </div>
                        <div className="flex justify-end gap-5 mt-4">
                            <Button
                                name="ยืนยัน"
                                onClick={handlerSubmit}
                                disabled={!data.type || !data.remark_date ?
                                    true
                                    :
                                    data.type == "911" && data.remark == "" // 911 คือ code_id ใน WDMT_MasterData..MasterCode > value = อื่นๆ
                                }
                            />
                            <Button
                                name="ยกเลิก"
                                onClick={handleClose}
                            />
                        </div>
                    </Card>
                </Backdrop>
                :
                <></>}
        </div>
    );
}