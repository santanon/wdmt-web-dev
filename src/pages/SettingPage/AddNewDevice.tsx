import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Input from "components/setting_component/Input/Input";
import InputFrame from "components/setting_component/Input/InputFrame";
import Divider from "components/setting_component/Table/Divider";
import {
  DeviceSerialSelector,
  SendDevice,
} from "interfaces/setting_type/deviceType";
import {
  addOEditDeviceState,
  setCanBus,
  setDeviceDescription,
  setDvrDeviceId,
  setDvrGpr,
  setDvrGprs,
  setDvrPowerCable,
  setDvrSystemId,
  setEngineShutOff,
  setIdleTime,
  setMaxSpeed,
  setMaxTemp1,
  setMaxTemp2,
  setMaxTemp3,
  setMicrophone,
  setMigrate,
  setMinTemp1,
  setMinTemp2,
  setMinTemp3,
  setMobileNumber,
  setNetwork,
  setOilSensor,
  setSimSerial,
  setTempSensor1,
  setTempSensor2,
  setTempSensor3,
  setVehId,
} from "store/setting_slice/addOEdit/addOEditDeviceSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getSelector } from "services/setting_services/getSelector";
import Selector from "components/setting_component/Input/Selector";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import {
  errorPopUpState,
  setErrorPopUpState,
} from "store/setting_slice/errorPopUpSlice";
import getDeviceSerialSelector from "services/setting_services/getDeviceSerialSelector";
import Frame from "components/setting_component/Layout/Frame";
import Button from "components/setting_component/Button/Button";
import ButtonRightFrame from "components/setting_component/Button/ฺButtonRightFrame";
import { setDeviceNew } from "store/setting_slice/addNewOAddExistSlice";
import { setDisplayDeviceInteract } from "store/setting_slice/displaySlice";
import { SendDeviceSerial } from "interfaces/setting_type/deviceSerialType";
import { addOEditDeviceSerialState } from "store/setting_slice/addOEdit/addOEditDeviceSerialSlice";
import { MasterCodeSelector } from "interfaces/setting_type/mastercodeType";
import { t } from "i18next";
import { AlertError } from "shared/services/alertService";
import { dvrCode, gpsCode } from "shared/setting/masterCode";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

interface Props {
  scrollToElem?: React.RefObject<HTMLDivElement>;
}

export default function AddNewDevice({ scrollToElem }: Props) {
  const [selectorData, setSelectorData] = useState<MasterCodeSelector>();
  const [deviceSerialSelector, setDeviceSerialSelector] =
    useState<DeviceSerialSelector>();

  const location = useLocation();
  const segments = location.pathname.split("/").splice(2);
  const menu = segments[0];
  const addNew1OId = segments[1];
  const addNew2OEdit = segments[2];
  // const addNew2 = segments[3];
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const addOEditDevice: SendDevice = useSelector(addOEditDeviceState);
  const addOEditDeviceSerial: SendDeviceSerial = useSelector(
    addOEditDeviceSerialState
  );
  const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
  const permission = useGetPermissionQuery();

  // useEffect
  useEffect(() => {
    getSelector(setSelectorData, "device");
  }, []);

  useEffect(() => {
    getDeviceSerialSelector(
      setDeviceSerialSelector,
      addOEditDevice.device.device_config_type
    );
  }, [addOEditDevice.device.device_config_type]);

  const handleClickSave = async () => {
    const device = addOEditDevice.device;
    const deviceConfig = addOEditDevice.deviceConfig;
    const deviceOption = addOEditDevice.deviceOption;
    const deviceId: string = uuidv4();

    if (
      /* device */ !device.device_serial_id ||
      /* deviceConfig */
      !deviceConfig.gateway_port_code_id ||
      !deviceConfig.ip_address_code_id ||
      !deviceConfig.loop_time_engine_off_code_id ||
      !deviceConfig.loop_time_engine_on_code_id ||
      !deviceConfig.mobile_number ||
      !deviceConfig.sim_serial ||
      !deviceConfig.sim_type_code_id ||
      !deviceConfig.sms_message_center_code_id ||
      !deviceConfig.sms_server_number_code_id ||
      !deviceConfig.software_version_code_id
    ) {
      dispatch(
        setErrorPopUpState({
          active: await AlertError(
            t("error-occur"),
            t("please-fill-in-all-required-data-before-submitting")
          ),
          message: "",
        })
      );
    } else {
      dispatch(
        setDeviceNew({
          migrate: false,
          device: { ...device, device_id: deviceId },
          deviceConfig: deviceConfig,
          deviceOption: deviceOption,
        })
      );
      dispatch(
        setDisplayDeviceInteract({
          box_type: addOEditDeviceSerial.deviceSerial.device_type,
          device_id: deviceId,
          device_serial_id: null,
          RowNum: null,
          serial_id: addOEditDeviceSerial.deviceSerial.serial_id,
          sim_type: addOEditDevice.deviceConfig.sim_type,
          veh_id: addOEditDevice.device.veh_id ?? "-",
        })
      );
      navigate("..", { relative: "path" });
    }
  };
  return (
    <Frame breadCrumbs={menu !== "device"} pb={menu !== "device" ? "long" : null}>
      {/* อุปกรณ์ */}
      <Divider title={t("device-detail")} scrollToElem={scrollToElem} />
      {isNaN(Number(addNew1OId)) &&
      !(menu == "device" && !permission.data!.mapPermission.button430) ? (
        <InputFrame>
          <Input
            label={t("migrate-veh-id")}
            type="checkbox-form"
            disabled={
              !isNaN(Number(addNew1OId)) ||
              (menu == "device" && !permission.data!.mapPermission.button430)
            }
            defaultValue={addOEditDevice.migrate}
            onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
              dispatch(setMigrate(e.currentTarget.checked))
            }
          />
          {addOEditDevice.migrate ? (
            <Input
              label={t("vehId")}
              placeholder={t("vehId")}
              type="number"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              defaultValue={addOEditDevice.device.veh_id ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                dispatch(setVehId(Number(e.currentTarget.value)))
              }
            />
          ) : (
            <></>
          )}
        </InputFrame>
      ) : null}
      {!addOEditDevice.migrate ? (
        <>
          <InputFrame>
            <Input
              label={t("deviceId") + "*"}
              placeholder={t("deviceId")}
              defaultValue={addOEditDevice.device.device_id}
              type="number"
              disabled
            />
            <Selector
              label={t("device-type") + "*"}
              selectorData={selectorData?.response[11]}
              type="selector"
              disabled={
                !isNaN(Number(addNew1OId)) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              required={
                errorPopUp.active &&
                !addOEditDevice.device.device_config_type_code_id
              }
              defaultValue={addOEditDevice.device.device_config_type}
            />
            <Selector
              label={t("serialId")}
              deviceSerialSelector={deviceSerialSelector}
              type="selector"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                !addOEditDevice.device.device_config_type_code_id ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              defaultValue={addOEditDevice.device.serial_id}
            />
            {addNew1OId !== "add-new-device" ? (
              <Input
                label={t("createDate") + "*"}
                placeholder={t("createDate")}
                type="date-time"
                disabled
                defaultValue={addOEditDevice.device.create_date}
              />
            ) : (
              <></>
            )}
          </InputFrame>

          <Input
            label={t("vehId*")}
            placeholder={t("vehId")}
            type="number"
            disabled={
              (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
              (menu == "device" && !permission.data!.mapPermission.button430)
            }
            defaultValue={addOEditDevice.device.veh_id ?? ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              dispatch(setVehId(Number(e.currentTarget.value)))
            }
            required={errorPopUp.active && !addOEditDevice.device.veh_id}
          />
        </>
      ) : (
        <></>
      )}
      {addOEditDevice.device.device_config_type_code_id ? (
        <>
          {/* ค่ากำหนด */}
          <Divider title={t("device-configuration")} />
          <InputFrame>
            <Input
              label={t("mobileNumber") + "*"}
              placeholder={t("mobileNumber")}
              type="number"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              defaultValue={addOEditDevice.deviceConfig.mobile_number}
              required={
                errorPopUp.active && !addOEditDevice.deviceConfig.mobile_number
              }
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                dispatch(setMobileNumber(e.currentTarget.value));
              }}
            />
            <Input
              label={t("simSerial") + "*"}
              placeholder={t("simSerial")}
              type="regular"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              defaultValue={addOEditDevice.deviceConfig.sim_serial}
              required={
                errorPopUp.active && !addOEditDevice.deviceConfig.sim_serial
              }
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                dispatch(setSimSerial(e.currentTarget.value))
              }
            />
            <Selector
              label={t("simType") + "*"}
              selectorData={selectorData?.response[0]}
              type="selector"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              required={
                errorPopUp.active &&
                !addOEditDevice.deviceConfig.sim_type_code_id
              }
              defaultValue={addOEditDevice.deviceConfig.sim_type}
            />

            <Input
              label={t("description")}
              placeholder={t("description")}
              type="regular"
              disabled={
                (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                (menu == "device" && !permission.data!.mapPermission.button430)
              }
              defaultValue={addOEditDevice.deviceConfig.description}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                dispatch(setDeviceDescription(e.currentTarget.value))
              }
            />
            {gpsCode == addOEditDevice.device.device_config_type_code_id ? (
              <>
                <Input
                  label={t("maxSpeed") + "*"}
                  placeholder={t("maxSpeed")}
                  type="regular"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceConfig.max_speed}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMaxSpeed(Number(e.currentTarget.value)))
                  }
                />
                <Input
                  label={t("idleTime") + "*"}
                  placeholder={t("idleTime")}
                  type="regular"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceConfig.idle_time}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setIdleTime(Number(e.currentTarget.value)))
                  }
                />
                <Selector
                  label={t("loopTimeEngineOn") + "*"}
                  selectorData={selectorData?.response[1]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.loop_time_engine_on_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.loop_time_engine_on}
                />
                <Selector
                  label={t("loopTimeEngineOff") + "*"}
                  selectorData={selectorData?.response[1]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.loop_time_engine_off_code_id
                  }
                  defaultValue={
                    addOEditDevice.deviceConfig.loop_time_engine_off
                  }
                />
                <Selector
                  label={t("gatewayPort") + "*"}
                  selectorData={selectorData?.response[2]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.gateway_port_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.gateway_port}
                />
                <Selector
                  label={t("ipAddress") + "*"}
                  selectorData={selectorData?.response[3]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.ip_address_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.ip_address}
                />
                <Selector
                  label={t("softwareVersion") + "*"}
                  selectorData={selectorData?.response[4]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.software_version_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.software_version}
                />
                <Selector
                  label={t("smsServerNumber") + "*"}
                  selectorData={selectorData?.response[5]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.sms_server_number_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.sms_server_number}
                />
                <Selector
                  label={t("smsMessageCenter") + "*"}
                  selectorData={selectorData?.response[6]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.sms_message_center_code_id
                  }
                  defaultValue={addOEditDevice.deviceConfig.sms_message_center}
                />
              </>
            ) : dvrCode == addOEditDevice.device.device_config_type_code_id ? (
              <>
                <Input
                  label={"dvr_system_id"}
                  placeholder={t("description")}
                  type="regular"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceConfig.dvr_system_id}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setDvrSystemId(e.currentTarget.value))
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.dvr_system_id
                  }
                />
                <Input
                  label={"dvr_device_id" + "*"}
                  placeholder={t("description")}
                  type="regular"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceConfig.dvr_device_id}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setDvrDeviceId(e.currentTarget.value))
                  }
                  required={
                    errorPopUp.active &&
                    !addOEditDevice.deviceConfig.dvr_device_id
                  }
                />
                <Input
                  label={"network" + "*"}
                  placeholder={t("network")}
                  type="regular"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceConfig.network!}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setNetwork(e.currentTarget.value))
                  }
                  required={
                    errorPopUp.active && !addOEditDevice.deviceConfig.network
                  }
                />
              </>
            ) : (
              <></>
            )}
          </InputFrame>
          {/* ตัวเลือกเสริม */}
          <Divider title={t("extra-option")} />

          {gpsCode == addOEditDevice.device.device_config_type_code_id ? (
            <>
              <InputFrame>
                <Selector
                  label={t("magnetic-card")}
                  selectorData={selectorData?.response[7]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={
                    addOEditDevice.deviceOption.driving_license_type
                  }
                />
                <Selector
                  label={t("emergency-signal")}
                  selectorData={selectorData?.response[9]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.sos_type}
                />
                <Selector
                  label={t("detect-speed")}
                  type="selector"
                  selectorData={selectorData?.response[8]}
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.speed_alert_type}
                />
              </InputFrame>
              <InputFrame>
                <Input
                  label={t("temp-sensor-1")}
                  placeholder={t("temp-sensor-1")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.temp_sensor_1}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                    dispatch(setTempSensor1(e.currentTarget.checked));
                  }}
                />
                <Input
                  label={t("min-temp-1")}
                  placeholder={t("min-temp-1")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_1 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.min_temp_1 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMinTemp1(Number(e.currentTarget.value)))
                  }
                />
                <Input
                  label={t("max-temp-1")}
                  placeholder={t("max-temp-1")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_1 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.max_temp_1 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMaxTemp1(Number(e.currentTarget.value)))
                  }
                />
              </InputFrame>
              <InputFrame>
                <Input
                  label={t("temp-sensor-2")}
                  placeholder={t("temp-sensor-2")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.temp_sensor_2}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                    dispatch(setTempSensor2(e.currentTarget.checked));
                  }}
                />
                <Input
                  label={t("min-temp-2")}
                  placeholder={t("min-temp-2")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_2 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.min_temp_2 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMinTemp2(Number(e.currentTarget.value)))
                  }
                />
                <Input
                  label={t("max-temp-2")}
                  placeholder={t("max-temp-2")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_2 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.max_temp_2 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMaxTemp2(Number(e.currentTarget.value)))
                  }
                />
              </InputFrame>
              <InputFrame>
                <Input
                  label={t("temp-sensor-3")}
                  placeholder={t("temp-sensor-3")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.temp_sensor_3}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) => {
                    dispatch(setTempSensor3(e.currentTarget.checked));
                  }}
                />
                <Input
                  label={t("min-temp-3")}
                  placeholder={t("min-temp-3")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_3 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.min_temp_3 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMinTemp3(Number(e.currentTarget.value)))
                  }
                />
                <Input
                  label={t("max-temp-3")}
                  placeholder={t("max-temp-3")}
                  type="number"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    !addOEditDevice.deviceOption.temp_sensor_3 ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.max_temp_3 ?? ""}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMaxTemp3(Number(e.currentTarget.value)))
                  }
                />
              </InputFrame>
              <InputFrame>
                <Input
                  label={t("oil-sensor")}
                  placeholder={t("oil-sensor")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.oil_sensor}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setOilSensor(e.currentTarget.checked))
                  }
                />
                <Input
                  label={t("canbus-oil-sensor")}
                  placeholder={t("canbus-oil-sensor")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.canbus_oil_sensor}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setCanBus(e.currentTarget.checked))
                  }
                />
                <Input
                  label={t("cut-engine")}
                  placeholder={t("cut-engine")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.engine_shut_off}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setEngineShutOff(e.currentTarget.checked))
                  }
                />
                <Input
                  label={t("microphone")}
                  placeholder={t("microphone")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.microphone}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setMicrophone(e.currentTarget.checked))
                  }
                />
              </InputFrame>
            </>
          ) : dvrCode == addOEditDevice.device.device_config_type_code_id ? (
            <>
              <InputFrame>
                <Selector
                  label={t("camera") + "*"}
                  selectorData={selectorData?.response[10]}
                  type="selector"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.dvr_cam_type}
                />
                <Input
                  label={t("connector-wire")}
                  placeholder={t("connector-wire")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.dvr_power_cable}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setDvrPowerCable(e.currentTarget.checked))
                  }
                />
                <Input
                  label={"GPR"}
                  placeholder={t("GPR")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.dvr_gpr}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setDvrGpr(e.currentTarget.checked))
                  }
                />
                <Input
                  label={"GPRS"}
                  placeholder={t("GPRS")}
                  type="checkbox-form"
                  disabled={
                    (!addNew2OEdit && !isNaN(Number(addNew1OId))) ||
                    (menu == "device" &&
                      !permission.data!.mapPermission.button430)
                  }
                  defaultValue={addOEditDevice.deviceOption.dvr_gprs}
                  onChecked={(e: React.ChangeEvent<HTMLInputElement>) =>
                    dispatch(setDvrGprs(e.currentTarget.checked))
                  }
                />
              </InputFrame>
            </>
          ) : (
            <></>
          )}
        </>
      ) : (
        <></>
      )}
      {menu !== "device" ? (
        <ButtonRightFrame fixed>
          <Button name="บันทึก" onClick={handleClickSave} />
          <Link to=".." relative="path">
            <Button name="ยกเลิก" />
          </Link>
        </ButtonRightFrame>
      ) : (
        <></>
      )}
    </Frame>
  );
}
