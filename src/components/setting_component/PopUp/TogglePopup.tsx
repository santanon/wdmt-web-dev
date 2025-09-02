import { Fragment } from "react";
import ButtonRightFrame from "../Button/ฺButtonRightFrame";
import Button from "../Button/Button";
import Divider from "../Table/Divider";
import { ToggleProps } from "interfaces/setting_type/componentType";
import { useSelector } from "react-redux";
import {
  setTogglePropsDefault,
  togglePropsPopUpState,
} from "store/setting_slice/togglePropsPopUpSlice";
import { useDispatch } from "react-redux";
import i18next, { t } from "i18next";
import { translateMenu } from "shared/setting/translateMenuOAdd1OId";

interface Props {
  handleConfirm: () => void;
}

export default function TogglePopup({ handleConfirm }: Props) {
  const toggleProps: ToggleProps = useSelector(togglePropsPopUpState);
  const dispatch = useDispatch();

  return (
    <Fragment>
      {toggleProps.active ? (
        <Fragment>
          <div
            className="fixed left-0 top-0 bg-black w-full h-full z-[10000] opacity-50"
            onClick={() => {
              dispatch(setTogglePropsDefault());
            }}
          ></div>
          <div
            className={`px-5 py-3  z-[10001] bg-white w-[500px] 
                           fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md 
                           flex flex-col gap-5 
                           break-all`}
          >
            <h1 className="text-[18px]">
              {toggleProps.type == "delete" ? (
                <></>
              ) : toggleProps.type == "save" ? (
                <>{t("adding")}</>
              ) : toggleProps.type == "change" ? (
                <>{t("changing")}</>
              ) : (
                <></>
              )}{" "}
              <span className="font-bold">
                {translateMenu(toggleProps.title, t)}
              </span>
              {i18next.language == "en" ? " Data" : ""}
            </h1>
            <Divider title="" />
            <p className="">
              {toggleProps.type == "delete"
                ? t("doYouWantToDelete")
                : toggleProps.type == "save"
                ? t("doYouWantToAdd")
                : toggleProps.type == "change"
                ? t("doYouWantToChange")
                : ""}
              <span className="font-bold"> {toggleProps.name} </span>
              {toggleProps.type == "delete" && i18next.language == "th"
                ? "ออกจากรายการข้อมูล"
                : toggleProps.type == "save" && i18next.language == "th"
                ? "ไปยังรายการข้อมูล"
                : toggleProps.type == "change" && i18next.language == "th"
                ? "ในรายการข้อมูล"
                : toggleProps.type == "delete"
                ? "from"
                : ""}{" "}
              {toggleProps.type == "save" && i18next.language == "en"
                ? "into "
                : toggleProps.type == "change" && i18next.language == "en"
                ? "in "
                : ""}
              <span className="font-bold">
                {translateMenu(toggleProps.title, t)}
              </span>{" "}
              {i18next.language == "en" ? "lists " : ""}
              {t("orNot")}
            </p>
            <ButtonRightFrame>
              <Button name="ยืนยัน" onClick={handleConfirm} />
              <Button
                name="ยกเลิก"
                onClick={() => dispatch(setTogglePropsDefault())}
              />
            </ButtonRightFrame>
          </div>
        </Fragment>
      ) : (
        <Fragment></Fragment>
      )}
    </Fragment>
  );
}
