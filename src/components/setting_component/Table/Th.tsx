import React, { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import Input from "../Input/Input";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { NewDataT } from "interfaces/setting_type/dataType";
import { Backdrop } from "@mui/material";

interface Props {
  type:
    | "customer"
    | "person"
    | "vehicle"
    | "contact"
    | "address"
    | "fleet"
    | "device"
    | "deviceSerial"
    | "card"
    | "document"
    | "installation"
    | "masterCode"
    | "vehicleModel"
    | "package"
    | "userAccount"
    | "profile"
    | "notification"
    | "vehicleRemark";
  sub?: true;
  addNew2OEdit?: string;
  addNew1OId?: string;
  noOption?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Th({
  type,
  sub,
  addNew1OId,
  addNew2OEdit,
  noOption,
  onChange,
}: Props) {
  const { t } = useTranslation();

  return (
    <>
      <ThClass>
        {onChange ? <Input type="checkbox" onChange={onChange} /> : t("no")}
      </ThClass>
      {/* <ThClass>data-id</ThClass> */}
      {type == "customer" ? (
        <>
          <ThClass>{t("customerName")}</ThClass>
          <ThClass>{t("telephone")}</ThClass>
          <ThClass>{t("email")}</ThClass>
        </>
      ) : type == "person" ? (
        <>
          <ThClass>{t("firstName-lastName")}</ThClass>
          <ThClass>{t("role")}</ThClass>
          <ThClass>{t("mobile")}</ThClass>
          <ThClass>{t("email")}</ThClass>
        </>
      ) : type == "vehicle" ? (
        <>
          <ThClass>{t("licensePlate")}</ThClass>
          <ThClass>{t("frameNo")}</ThClass>
          <ThClass>{t("vehicleType")}</ThClass>
          <ThClass>{t("model")}</ThClass>
        </>
      ) : type == "contact" ? (
        <>
          <ThClass>{t("contactDescription")}</ThClass>
          <ThClass>{t("contactType")}</ThClass>
          <ThClass>{t("owner")}</ThClass>
        </>
      ) : type == "address" ? (
        <>
          <ThClass>{t("addressDescription")}</ThClass>
          <ThClass>{t("addressType")}</ThClass>
        </>
      ) : type == "fleet" ? (
        <>
          <ThClass>{t("fleetName")}</ThClass>
          <ThClass>{t("numberOfVehicle")}</ThClass>
        </>
      ) : type == "device" ? (
        <>
          {sub ? (
            <></>
          ) : (
            <>
              <ThClass>{t("deviceId")}</ThClass>
              <ThClass>{t("vehId")}</ThClass>
              <ThClass>{t("serialId")}</ThClass>
              <ThClass>{t("deviceType")}</ThClass>
              <ThClass>{t("simType")}</ThClass>
            </>
          )}
        </>
      ) : type == "deviceSerial" ? (
        <>
          <ThClass>{t("serialId")}</ThClass>
          <ThClass>{t("device-extra-device-type")}</ThClass>
          <ThClass>{t("createDate")}</ThClass>
        </>
      ) : type == "card" ? (
        <>
          <ThClass>{t("cardType")}</ThClass>
          <ThClass>{t("cardDescription")}</ThClass>
          <ThClass>{t("owner")}</ThClass>
        </>
      ) : type == "document" ? (
        <>
          <ThClass>{t("documentType")}</ThClass>
          <ThClass>{t("documentName")}</ThClass>
          <ThClass>{t("owner")}</ThClass>
        </>
      ) : type == "installation" ? (
        <>
          <ThClass>{t("deviceVid")}</ThClass>
          <ThClass>{t("licensePlate")}</ThClass>
          <ThClass>{t("frameNo")}</ThClass>
          <ThClass>{t("installDate")}</ThClass>
          <ThClass>{t("uninstallDate")}</ThClass>
          <ThClass>{t("description")}</ThClass>
        </>
      ) : type == "vehicleRemark" ? (
        <>
          <ThClass>{t("remark")}</ThClass>
          <ThClass>{t("date")}</ThClass>
        </>
      ) : type == "masterCode" ? (
        <>
          <ThClass>{t("category")}</ThClass>
          <ThClass>{t("class")}</ThClass>
          <ThClass>{t("masterCodeName")}</ThClass>
        </>
      ) : type == "vehicleModel" ? (
        <>
          <ThClass>{t("brand")}</ThClass>
          <ThClass>{t("model")}</ThClass>
        </>
      ) : type == "package" ? (
        <>
          <ThClass>{t("packageName")}</ThClass>
          <ThClass>{t("packageType")}</ThClass>
          <ThClass>{t("licensePlate")}</ThClass>
          <ThClass>{t("deviceId")}</ThClass>
          <ThClass>{t("price")}</ThClass>
        </>
      ) : type == "userAccount" ? (
        <>
          <ThClass>{t("firstName-lastName")}</ThClass>
          <ThClass>{t("userName")}</ThClass>
          <ThClass>{t("profile")}</ThClass>
        </>
      ) : type == "profile" ? (
        <>
          <ThClass>{t("profileName")}</ThClass>
        </>
      ) : type == "notification" ? (
        <>
          <ThClass>{t("licensePlate")}</ThClass>
          <ThClass>{t("day")}</ThClass>
          <ThClass>{t("starting-time")}</ThClass>
          <ThClass>{t("ending-time")}</ThClass>
          <ThClass>{t("line")}</ThClass>
          <ThClass>{t("email")}</ThClass>
          <ThClass>{t("message")}</ThClass>
          <ThClass>{t("self-set-message")}</ThClass>
        </>
      ) : (
        <></>
      )}
      {!addNew2OEdit && !isNaN(Number(addNew1OId)) ? (
        <></>
      ) : (
        <>{!noOption ? <ThClass>{t("option")}</ThClass> : <></>}</>
      )}
    </>
  );
}

interface Children {
  children: React.ReactNode;
  activeColumnId?: string | null;
  columnSize?: "small" | "medium" | "large";
  columnId?: keyof NewDataT[0];
  handleSetActiveColumnId?: (columnId: keyof NewDataT[0] | null) => void;
  sortStatus?: null | "asc" | "desc";
  handleSetSortStatus?: (status: null | "asc" | "desc") => void;
  columnFilter?: string;
  handleSetColumnFilter?: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSetFilterPopUp?: (boolean: boolean) => void;
  filterPopUp?: boolean;
}

export function ThClass({
  children,
  columnId,

  activeColumnId,
  handleSetActiveColumnId,
  sortStatus,
  handleSetSortStatus,
  columnFilter,
  filterPopUp,
  handleSetFilterPopUp,
  handleSetColumnFilter,
}: Children) {
  const clickSort = () => {
    if (handleSetActiveColumnId && handleSetSortStatus && columnId) {
      handleSetActiveColumnId(columnId);
      handleSetSortStatus("asc");
    }
  };

  const clickAscending = () => {
    if (handleSetSortStatus) handleSetSortStatus("desc");
  };

  const clickDescending = () => {
    if (handleSetSortStatus) handleSetSortStatus(null);
  };

  return (
    <>
      <th
        className={`px-3 mr-auto
                 font-normal
                 break-words
                 hover:outline hover:outline-1 hover:outline-blue-400
                 hover:resize-x ${filterPopUp ? "" :"overflow-hidden"}
      `}
      >
        <div
          className={`flex justify-between
                    group 
      `}
        >
          {children}
          <div className="flex">
            {columnId &&
            filterPopUp !== undefined &&
            handleSetFilterPopUp &&
            columnFilter !== undefined &&
            handleSetColumnFilter &&
            handleSetActiveColumnId ? (
              <>
                {activeColumnId == columnId ? (
                  <Backdrop
                    className="bg-black/5 "
                    open={filterPopUp}
                    onClick={() => handleSetFilterPopUp(false)}
                  />
                ) : null}

                <div className="relative">
                  <div
                    onClick={() => {
                      handleSetFilterPopUp(true);
                      handleSetActiveColumnId(columnId);
                    }}
                  >
                    <FilterAltIcon
                      className={`
                            
                            transition-all
                            ${
                              activeColumnId == columnId && columnFilter
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-50"
                            }
                 `}
                    />
                  </div>

                  {activeColumnId == columnId ? (
                    <div
                      className={`absolute
                                bg-white
                                shadow-sm
                                px-5 py-3
                                rounded-md
                                flex gap-2
                                -left-28
                    ${filterPopUp ? "" : "hidden"}`}
                    >
                      <input
                        className={`border
                                
                                
                    `}
                        value={columnFilter.toString()}
                        onChange={(e) => {
                          handleSetColumnFilter(e);
                          handleSetActiveColumnId(columnId);
                        }}
                      />
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}
            {columnId ? (
              sortStatus == null || activeColumnId !== columnId ? (
                <ArrowDownwardIcon
                  onClick={clickSort}
                  className={`opacity-0 
                            transition-all
                            group-hover:opacity-50
                            `}
                />
              ) : sortStatus == "asc" && activeColumnId == columnId ? (
                <ArrowDownwardIcon onClick={clickAscending} />
              ) : sortStatus == "desc" && activeColumnId == columnId ? (
                <ArrowUpwardIcon onClick={clickDescending} />
              ) : (
                <></>
              )
            ) : null}
          </div>
        </div>
      </th>
    </>
  );
}
