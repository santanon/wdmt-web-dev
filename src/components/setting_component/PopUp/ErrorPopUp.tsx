import { useSelector } from "react-redux";
import {
  errorPopUpState,
  setErrorPopUpState,
} from "store/setting_slice/errorPopUpSlice";
import { ErrorPopUpType } from "interfaces/setting_type/componentType";
import { useDispatch } from "react-redux";
import { t } from "i18next";

export default function ErrorPopUp() {
  const errorPopUp: ErrorPopUpType = useSelector(errorPopUpState);
  const dispatch = useDispatch();
  return (
    <>
      <div
        className={`fixed top-36 left-1/2 -translate-x-1/2 h-12 z-50 
                         w-[800px] px-3 
                        bg-[#F8D7DA] rounded-sm 
                         flex justify-between items-center transition-all ${
                           errorPopUp.active
                             ? "scale-100 visible"
                             : "scale-0 invisible"
                         }`}
      >
        <p>
          <span className="font-bold">{t("error-occur")} </span>
          {" - "}
          {errorPopUp.message}
        </p>
        <i
          className="fa-solid fa-x cursor-pointer"
          onClick={() => {
            dispatch(setErrorPopUpState({ active: false, message: "" }));
          }}
        />
      </div>
    </>
  );
}
