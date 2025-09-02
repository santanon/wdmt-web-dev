import i18next, { t } from "i18next";
import { ActionBy } from "interfaces/setting_type/reduxType";
import { NavigateFunction } from "react-router-dom";
import { deleteData } from "services/setting_services/deleteData";
import { translateMenu } from "./translateMenuOAdd1OId";
import { AlertConfirm } from "shared/services/alertService";
import { NewDataT } from "interfaces/setting_type/dataType";
import { RefObject } from "react";
import html2canvas from "html2canvas";
import { getUserInfo } from "shared/util/localstorageUtil";

export const handleToggleDeleteShowUp: (
  e: React.MouseEvent<HTMLLIElement>,
  menu: string,
  actionBy: ActionBy,
  navigate: NavigateFunction
) => void = async (e, menu, actionBy, navigate) => {
  const title = menu;
  const dataName = e.currentTarget.getAttribute("data-name");
  const id = Number(e.currentTarget.id);

  const result = await AlertConfirm(
    "question",
    `${t("deleting")} ${translateMenu(title, t)} ${
      i18next.language == "en" ? " Data" : ""
    }`,
    ` ${t("doYouWantToDelete")} ${dataName} ${
      i18next.language == "th" ? "ออกจากรายการข้อมูล" : "from"
    } ${translateMenu(title, t)} ${
      i18next.language == "en" ? "lists " : ""
    } ${t("orNot")}`
  );

  if (result) {
    handleDeleteConfirm(id, menu, actionBy, navigate);
  }
};

export const handleDeleteConfirm: (
  id: number,
  menu: string,
  actionBy: ActionBy,
  navigate: NavigateFunction
) => void = async (id, menu, actionBy, navigate) => {
  const form = new FormData();
  form.append("jsonData", JSON.stringify(actionBy));
  const result = await deleteData(id, menu, form);
  if (result) navigate(`/setting/${menu}`);
};

export const bufferToFile = (buffer: Buffer, filename: string) => {
  try {
    const uint8Array = new Uint8Array(buffer);

    const blob = new Blob([uint8Array], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);

    const event = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
    });
    link.dispatchEvent(event);

    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.log(err);
  }
};

export const capChartImages = async (
  chartCapture: RefObject<HTMLDivElement>
) => {
  const chartElems = chartCapture.current?.childNodes;
  const images = [];

  if (chartElems) {
    for (const chartElem of chartElems) {
      const canvas = await html2canvas(
        chartElem.childNodes[0].childNodes[0] as HTMLElement
      );
      const image = canvas.toDataURL("image/png", 1.0);
      images.push(image);
    }
  }

  return images;
};

export const base64PdfToFile = (base64: string) => {
  try {
    base64 = base64.split(",")[1];
    // Decode base64 to binary
    const binaryPdf = atob(base64);

    // Create a Blob from the binary data
    const blob = new Blob([binaryPdf], { type: "application/pdf" });

    // Create a URL for the Blob
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Oil Report.pdf");
    document.body.appendChild(link);

    const event = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
    });
    link.dispatchEvent(event);

    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.log(err);
  }
};

export const sortASC = (
  data: { [key: string]: string | number | null }[],
  key: keyof NewDataT[0]
) => {
  return data.sort((a, b) => {
    if (a[key]! < b[key]!) {
      return -1;
    }
    if (a[key]! > b[key]!) {
      return 1;
    }
    return 0; // Names are equal
  });
};

export const sortDESC = (
  data: { [key: string]: string | number | null }[],
  key: keyof NewDataT[0]
) => {
  return data.sort((a, b) => {
    if (a[key]! > b[key]!) {
      return -1;
    }
    if (a[key]! < b[key]!) {
      return 1;
    }
    return 0; // Names are equal
  });
};

export const convertDate = (date: Date) => {
  date.setHours(date.getHours() - 7);
  return `${date.getFullYear()}-${
    (date.getMonth().toString().length == 1 ? "0" : "") + (date.getMonth() + 1)
  }-${(date.getDate().toString().length == 1 ? "0" : "") + date.getDate()} ${
    (date.getHours().toString().length == 1 ? "0" : "") + date.getHours()
  }:${
    (date.getMinutes().toString().length == 1 ? "0" : "") + date.getMinutes()
  }:${
    (date.getSeconds().toString().length == 1 ? "0" : "") + date.getSeconds()
  }`;
};

export const listLicensePlate = (
  data: { [key: string]: string | number }[][],
  key: string
) => {
  const licensePlateList = [];

  for (const d of data)
    licensePlateList.push(d.length ? (d[0][key] as string) : "");

  return licensePlateList;
};

export const currentDate = () => new Date().toLocaleString("en-GB");

export const calDateInRange = (startDate: string, endDate: string) =>
  Math.ceil(
    (new Date(endDate).getTime() - new Date(startDate).getTime()) /
      (24 * 60 * 60 * 1000)
  );

export function getDaysInMonth(month: number, year: number) {
  // Array of days in each month (index 0 = January, index 11 = December)
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  // Validate the input month (should be between 0 and 11)
  if (month < 0 || month > 11) {
    throw new Error(
      "Invalid month. Please enter a value between 0 (January) and 11 (December)."
    );
  }

  // Check for leap year if the month is February
  if (
    month === 1 &&
    ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)
  ) {
    return 29;
  }

  // Return the number of days in the given month
  return daysInMonth[month];
}

export function formatDate(date: Date) {
  const padZero = (num: number, size: number) => {
    let s = "000" + num;
    return s.substr(s.length - size);
  };

  let year = date.getFullYear();
  let month = padZero(date.getMonth() + 1, 2);
  let day = padZero(date.getDate(), 2);
  let hours = padZero(date.getHours(), 2);
  let minutes = padZero(date.getMinutes(), 2);
  let seconds = padZero(date.getSeconds(), 2);

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export const isWDMTAdmin = () => {
  const { profileId } = getUserInfo();
  return { 1: true, 2: true }[profileId as number];
};
