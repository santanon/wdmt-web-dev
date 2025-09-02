import Button from "../Button/Button";
import Input from "../Input/Input";
import { ChangeEvent, useState } from "react";
import PopUpFrame from "./PopUpFrame";
import Label from "../Input/Label";
import {
  getDocumentTemplate,
  postNewFleetStructure,
} from "services/setting_services/getFile";
import { useTranslation } from "react-i18next";
import { AlertWarning } from "shared/services/alertService";

export default function NewStructure() {
  const [newStructure, setNewStructure] = useState<boolean>(false);
  const [file, setFile] = useState<FileList>();

  const { t } = useTranslation();

  const handleOpenNewStructure = () => {
    setNewStructure(true);
  };

  const handleCloseNewStructure = () => {
    setNewStructure(false);
    setFile(undefined);
  };

  const handleDownloadNewStructureExample = async () => {
    await getDocumentTemplate(1);
  };

  const handleDownloadNewStructureTemplate = async () => {
    await getDocumentTemplate(2);
  };

  const handleConfirmSentFile = () => {
    if (file) {
      const formData = new FormData();
      formData.append("files", file[0]);
      postNewFleetStructure(formData);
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
        title={t("add-new-fleet-structure")}
        active={newStructure}
        onCancel={handleCloseNewStructure}
        onConfirm={handleConfirmSentFile}
      >
        <div>
          <Label value={t("excel-file-example")} />
          <Button
            name="ดาวน์โหลด"
            onClick={handleDownloadNewStructureExample}
          />
        </div>
        <div>
          <Label value={t("excel-file-template")} />
          <Button
            name="ดาวน์โหลด"
            onClick={handleDownloadNewStructureTemplate}
          />
        </div>
        <Input
          type="file"
          label={t("excel-file")}
          handleUploadFile={handleUploadFile}
        />
      </PopUpFrame>
      <Button name="เพิ่มโครงสร้าง" onClick={handleOpenNewStructure} />
    </>
  );
}
