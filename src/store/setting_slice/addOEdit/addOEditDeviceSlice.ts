import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "store/store";
import {
  IndividualDevice,
  SendDevice,
} from "interfaces/setting_type/deviceType";

const initialState: SendDevice = {
  migrate: false,
  device: {
    device_config_type: "",
    device_config_type_code_id: null,
    device_id: 0,
    veh_id: null,
    device_serial_id: 0,
    serial_id: "",
    create_date: "",
  },
  deviceConfig: {
    idle_time: 0,
    max_speed: 0,
    loop_time_engine_off_code_id: null,
    loop_time_engine_on_code_id: null,
    gateway_port_code_id: null,
    ip_address_code_id: null,
    mobile_number: "",
    sim_serial: "",
    sim_type_code_id: null,
    sms_message_center_code_id: null,
    sms_server_number_code_id: null,
    software_version_code_id: null,
    description: "",
    gateway_port: "",
    ip_address: "",
    loop_time_engine_off: "",
    loop_time_engine_on: "",
    sim_type: "",
    sms_message_center: "",
    sms_server_number: "",
    software_version: "",
    dvr_device_id: "",
    dvr_system_id: "",
    network: "",
  },
  deviceOption: {
    driving_license_type_code_id: null,
    dvr_cam_type_code_id: null,
    dvr_gpr: false,
    dvr_gprs: false,
    dvr_power_cable: false,
    driving_license_type: "",
    dvr_cam_type: "",
    engine_shut_off: false,
    max_temp_1: null,
    max_temp_2: null,
    max_temp_3: null,
    min_temp_1: null,
    min_temp_2: null,
    min_temp_3: null,
    temp_sensor_1: false,
    temp_sensor_2: false,
    temp_sensor_3: false,
    oil_sensor: false,
    sos_type: "",
    sos_type_code_id: null,
    speed_alert_type: "",
    speed_alert_type_code_id: null,
    microphone: false,
    canbus_oil_sensor: false,
  },
};

const addOEditDeviceSlice = createSlice({
  name: "addOEditDevice",
  initialState,
  reducers: {
    setDevice(
      state,
      action: PayloadAction<IndividualDevice["response"]["device"]>
    ) {
      state.device = {
        ...action.payload,
      };
    },
    setDeviceConfig(
      state,
      action: PayloadAction<IndividualDevice["response"]["deviceConfig"]>
    ) {
      state.deviceConfig = { ...action.payload };
    },
    setDeviceOption(
      state,
      action: PayloadAction<IndividualDevice["response"]["deviceOption"]>
    ) {
      state.deviceOption = {
        ...action.payload,
      };
    },
    setIdleTime(state, action: PayloadAction<number>) {
      state.deviceConfig.idle_time = action.payload;
    },
    setMaxSpeed(state, action: PayloadAction<number>) {
      state.deviceConfig.max_speed = action.payload;
    },
    setDeviceConfigTypeCodeId(state, action: PayloadAction<number | null>) {
      state.device.device_config_type_code_id = action.payload
        ? action.payload
        : null;
      state.deviceConfig = initialState.deviceConfig;
      state.deviceOption = initialState.deviceOption;
    },
    setDeviceConfigType(state, action: PayloadAction<string>) {
      state.device.device_config_type = action.payload;
    },
    setMigrate(_state, action: PayloadAction<boolean>) {
      return { ...initialState, migrate: action.payload };
    },
    setMicrophone(state, action: PayloadAction<boolean>) {
      state.deviceOption.microphone = action.payload;
    },
    setSpeedAlertType(state, action: PayloadAction<string>) {
      state.deviceOption.speed_alert_type = action.payload;
    },
    setSpeedAlertTypeCodeId(state, action: PayloadAction<number>) {
      state.deviceOption.speed_alert_type_code_id = action.payload;
    },
    setTempSensor1(state, action: PayloadAction<boolean>) {
      state.deviceOption.temp_sensor_1 = action.payload;
      if (!action.payload) {
        state.deviceOption.max_temp_1 = null;
        state.deviceOption.min_temp_1 = null;
      }
    },
    setTempSensor2(state, action: PayloadAction<boolean>) {
      state.deviceOption.temp_sensor_2 = action.payload;
      if (!action.payload) {
        state.deviceOption.max_temp_2 = null;
        state.deviceOption.min_temp_2 = null;
      }
    },
    setTempSensor3(state, action: PayloadAction<boolean>) {
      state.deviceOption.temp_sensor_3 = action.payload;
      if (!action.payload) {
        state.deviceOption.max_temp_3 = null;
        state.deviceOption.min_temp_3 = null;
      }
    },
    setSosType(state, action: PayloadAction<string>) {
      state.deviceOption.sos_type = action.payload;
    },
    setSosTypeCodeId(state, action: PayloadAction<number>) {
      state.deviceOption.sos_type_code_id = action.payload;
    },
    setDrivingLicense(state, action: PayloadAction<string>) {
      state.deviceOption.driving_license_type = action.payload;
    },
    setDvrCamType(state, action: PayloadAction<string>) {
      state.deviceOption.dvr_cam_type = action.payload;
    },
    setEngineShutOff(state, action: PayloadAction<boolean>) {
      state.deviceOption.engine_shut_off = action.payload;
    },
    setMaxTemp1(state, action: PayloadAction<number>) {
      state.deviceOption.max_temp_1 = action.payload;
    },
    setMinTemp1(state, action: PayloadAction<number>) {
      state.deviceOption.min_temp_1 = action.payload;
    },
    setMaxTemp2(state, action: PayloadAction<number>) {
      state.deviceOption.max_temp_2 = action.payload;
    },
    setMinTemp2(state, action: PayloadAction<number>) {
      state.deviceOption.min_temp_2 = action.payload;
    },
    setMaxTemp3(state, action: PayloadAction<number>) {
      state.deviceOption.max_temp_3 = action.payload;
    },
    setMinTemp3(state, action: PayloadAction<number>) {
      state.deviceOption.min_temp_3 = action.payload;
    },
    setOilSensor(state, action: PayloadAction<boolean>) {
      state.deviceOption.canbus_oil_sensor = false;
      state.deviceOption.oil_sensor = action.payload;
    },
    setCanBus(state, action: PayloadAction<boolean>) {
      state.deviceOption.oil_sensor = false;
      state.deviceOption.canbus_oil_sensor = action.payload;
    },
    setDvrDeviceId(state, action: PayloadAction<string>) {
      state.deviceConfig.dvr_device_id = action.payload;
    },
    setDvrSystemId(state, action: PayloadAction<string>) {
      state.deviceConfig.dvr_system_id = action.payload;
    },
    setDrivingLicenseTypeCodeId(state, action: PayloadAction<number>) {
      state.deviceOption.driving_license_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setDvrCamTypeCodeId(state, action: PayloadAction<number>) {
      state.deviceOption.dvr_cam_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setDvrGpr(state, action: PayloadAction<boolean>) {
      state.deviceOption.dvr_gpr = action.payload;
    },
    setDvrGprs(state, action: PayloadAction<boolean>) {
      state.deviceOption.dvr_gprs = action.payload;
    },
    setDvrPowerCable(state, action: PayloadAction<boolean>) {
      state.deviceOption.dvr_power_cable = action.payload;
    },
    setDeviceId(state, action: PayloadAction<number>) {
      state.device.device_id = action.payload;
    },
    setVehId(state, actions: PayloadAction<number | null>) {
      state.device.veh_id = actions.payload;
    },
    setDeviceSerialIdDevice(state, actions: PayloadAction<number>) {
      state.device.device_serial_id = actions.payload;
    },
    setDeviceCreateDate(state, action: PayloadAction<string>) {
      state.device.create_date =
        action.payload[action.payload.length - 1] == "Z"
          ? action.payload.slice(0, -1)
          : action.payload;
    },

    setLoopTimeEngineOffCodeId(state, actions: PayloadAction<number | null>) {
      state.deviceConfig.loop_time_engine_off_code_id = actions.payload
        ? actions.payload
        : null;
    },
    setLoopTimeEngineOnCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.loop_time_engine_on_code_id = action.payload
        ? action.payload
        : null;
    },
    setGatewayPortCodeId(state, actions: PayloadAction<number | null>) {
      state.deviceConfig.gateway_port_code_id = actions.payload
        ? actions.payload
        : null;
    },
    setIpAddressCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.ip_address_code_id = action.payload
        ? action.payload
        : null;
    },
    setMobileNumber(state, actions: PayloadAction<string>) {
      state.deviceConfig.mobile_number = actions.payload;
    },
    setSimSerial(state, actions: PayloadAction<string>) {
      state.deviceConfig.sim_serial = actions.payload;
    },
    setSimTypeCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.sim_type_code_id = action.payload
        ? action.payload
        : null;
    },
    setSmsMessageCenterCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.sms_message_center_code_id = action.payload
        ? action.payload
        : null;
    },
    setSmsServerNumberCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.sms_server_number_code_id = action.payload
        ? action.payload
        : null;
    },
    setSoftwareVersionCodeId(state, action: PayloadAction<number | null>) {
      state.deviceConfig.software_version_code_id = action.payload
        ? action.payload
        : null;
    },
    setDeviceDescription(state, action: PayloadAction<string>) {
      state.deviceConfig.description = action.payload;
    },
    setDeviceSerial(state, action: PayloadAction<string>) {
      state.device.serial_id = action.payload;
    },
    setSimType(state, action: PayloadAction<string>) {
      state.deviceConfig.sim_type = action.payload;
    },
    setLoopTimeEngineOn(state, action: PayloadAction<string>) {
      state.deviceConfig.loop_time_engine_on = action.payload;
    },
    setLoopTimeEngineOff(state, action: PayloadAction<string>) {
      state.deviceConfig.loop_time_engine_off = action.payload;
    },
    setGatewayPort(state, action: PayloadAction<string>) {
      state.deviceConfig.gateway_port = action.payload;
    },
    setIpAddress(state, action: PayloadAction<string>) {
      state.deviceConfig.ip_address = action.payload;
    },
    setSoftwareVersion(state, action: PayloadAction<string>) {
      state.deviceConfig.software_version = action.payload;
    },
    setSmsServerNumber(state, action: PayloadAction<string>) {
      state.deviceConfig.sms_server_number = action.payload;
    },
    setSmsMessageCenter(state, action: PayloadAction<string>) {
      state.deviceConfig.sms_message_center = action.payload;
    },
    setDefaultDevice() {
      return initialState;
    },
    setNetwork(state, action: PayloadAction<string>) {
      state.deviceConfig.network = action.payload;
    },
  },
});

export const {
  setCanBus,
  setNetwork,
  setDeviceConfigType,
  setDeviceConfigTypeCodeId,
  setMicrophone,
  setDeviceId,
  setDeviceSerialIdDevice,
  setGatewayPortCodeId,
  setMobileNumber,
  setSimSerial,
  setSimTypeCodeId,
  setSmsMessageCenterCodeId,
  setSmsServerNumberCodeId,
  setSoftwareVersionCodeId,
  setVehId,
  setIpAddressCodeId,
  setDeviceCreateDate,
  setDeviceDescription,
  setLoopTimeEngineOffCodeId,
  setLoopTimeEngineOnCodeId,
  setDefaultDevice,
  setDeviceSerial,
  setGatewayPort,
  setIpAddress,
  setLoopTimeEngineOff,
  setLoopTimeEngineOn,
  setSimType,
  setSmsMessageCenter,
  setSmsServerNumber,
  setSoftwareVersion,
  setDrivingLicense,
  setDrivingLicenseTypeCodeId,
  setDvrCamType,
  setDvrCamTypeCodeId,
  setDvrDeviceId,
  setDvrGpr,
  setDvrGprs,
  setDvrSystemId,
  setDeviceOption,
  setEngineShutOff,
  setIdleTime,
  setDevice,
  setDeviceConfig,
  setMaxSpeed,
  setOilSensor,
  setDvrPowerCable,
  setSosType,
  setSosTypeCodeId,
  setSpeedAlertType,
  setSpeedAlertTypeCodeId,
  setMaxTemp1,
  setMaxTemp2,
  setMaxTemp3,
  setMinTemp1,
  setMinTemp2,
  setMinTemp3,
  setTempSensor1,
  setTempSensor2,
  setTempSensor3,
  setMigrate,
} = addOEditDeviceSlice.actions;

export const addOEditDeviceState = (state: RootState) => state.addOEditDevice;

export default addOEditDeviceSlice.reducer;
