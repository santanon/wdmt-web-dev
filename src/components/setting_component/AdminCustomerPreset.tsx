import { useTranslation } from "react-i18next";
import Input from "./Input/Input";
import {
  fetchAbleIds,
  fetchCheckedIds,
  fetchFeatureJson,
  setAdminCustomerPreset,
} from "store/setting_slice/addOEdit/addOEditProfileSlice";
import { useDispatch } from "react-redux";
import { adminCustomerPreset } from "shared/util/navigation";
import { useLocation } from "react-router-dom";
import { useGetPermissionQuery } from "store/setting_slice/settingApiSlice";

export default function AdminCustomerPreset() {
  const { t } = useTranslation();

  const location = useLocation();
  const segments = location.pathname.split("/").splice(3);
  const addNew1OId = segments[0];
  const addNew2OEdit = segments[1];

  const dispatch = useDispatch();
  const { data, isLoading } = useGetPermissionQuery();

  return (
    <>
      {addNew2OEdit || (isNaN(Number(addNew1OId)) && !isLoading) ? (
        <Input
          type="checkbox-form"
          label={t("admin-customer-preset")}
          onChecked={(e) => {
            const checked = e.currentTarget.checked;
            if (checked) {
              dispatch(fetchFeatureJson(adminCustomerPreset));
              dispatch(
                fetchAbleIds([
                  adminCustomerPreset,
                  data!.treePermission,
                  data!.mapPermission,
                ])
              );
              dispatch(fetchCheckedIds(adminCustomerPreset));
            } else dispatch(setAdminCustomerPreset());
          }}
        />
      ) : null}
    </>
  );
}
