import { ChangeEvent, useState } from "react";
import Button from "../Button/Button";
import { useTranslation } from "react-i18next";
import {
  getDocumentTemplate,
  getFleetFromProfileId,
  postChangeFleetStructure,
} from "services/setting_services/getFile";
import { AlertWarning } from "shared/services/alertService";
import PopUpFrame from "./PopUpFrame";
import Label from "../Input/Label";
import Input from "../Input/Input";

export default function ChangeStructure() {
  const [changeStructure, setChangeStructure] = useState<boolean>(false);
  const [file, setFile] = useState<FileList>();

  const { t } = useTranslation();

  const handleOpenChangeStructure = () => {
    setChangeStructure(true);
  };

  const handleCloseChangeStructure = () => {
    setChangeStructure(false);
    setFile(undefined);
  };

  const handleDownloadChangeStructureExample = async () => {
    await getDocumentTemplate(3);
  };

  const handleDownloadChangeStructureTemplate = async () => {
    await getFleetFromProfileId();
  };

  const handleConfirmSentFile = () => {
    if (file) {
      const formData = new FormData();
      formData.append("files", file[0]);
      postChangeFleetStructure(formData);
    }
  };

  const handleUploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files;

    if (file)
      if (!file[0].name.endsWith(".xlsx")) {
        e.currentTarget.value = "";
        AlertWarning("สกุลไฟล์ผิดประเภท", "กรุณา upload ไฟล์นามสกุล xlsx");
      } else setFile(file);
  };

  return (
    <>
      <PopUpFrame
        title={t("change-fleet-structure")}
        active={changeStructure}
        onCancel={handleCloseChangeStructure}
        onConfirm={handleConfirmSentFile}
      >
        <div>
          <Label value={t("excel-file-example")} />
          <Button
            name="ดาวน์โหลด"
            onClick={handleDownloadChangeStructureExample}
          />
        </div>
        <div>
          <Label value={t("excel-file-template")} />
          <Button
            name="ดาวน์โหลด"
            onClick={handleDownloadChangeStructureTemplate}
          />
        </div>
        <Input
          type="file"
          label={t("excel-file")}
          handleUploadFile={handleUploadFile}
        />
      </PopUpFrame>
      <Button name="เปลี่ยนแปลงโครงสร้าง" onClick={handleOpenChangeStructure} />
    </>
  );
}
