import i18next, { TFunction, t } from "i18next";

export const translateMenu = (menu: string, t: TFunction) => {
  return menu == "customer" || menu == "add-new-customer"
    ? (i18next.language == "th" ? "ชื่อ" : "") + t("customer")
    : menu == "person" || menu == "add-new-person"
    ? (i18next.language == "th" ? "ชื่อ" : "") + t("person")
    : menu == "fleet" || menu == "add-new-fleet"
    ? (i18next.language == "th" ? "ชื่อ" : "") + t("fleet")
    : menu == "address" || menu == "add-new-address"
    ? t("address")
    : menu == "contact" || menu == "add-new-contact"
    ? t("contact")
    : menu == "document" || menu == "add-new-document"
    ? t("document")
    : menu == "card" || menu == "add-new-card"
    ? t("card")
    : menu == "vehicle" || menu == "add-new-vehicle"
    ? t("vehicle")
    : menu == "device" || menu == "add-new-device"
    ? t("device-configuration")
    : menu == "device-serial" || menu == "add-new-device-serial"
    ? t("deviceSerial")
    : menu == "master-code" || menu == "add-new-master-code"
    ? t("master-code")
    : menu == "vehicle-model" || menu == "add-new-vehicle-model"
    ? t("vehicleModel")
    : menu == "package" || menu == "add-new-package"
    ? t("package")
    : menu == "user-account" || menu == "add-new-user-account"
    ? t("userAccount")
    : menu == "profile" || menu == "add-new-profile"
    ? t("profile")
    : menu == "notification" || menu == "add-new-notification"
    ? t("notification")
    : "";
};

export const translateFilter = (menu: string, t: TFunction) => {
  return menu == "customer"
    ? t("customerName")
    : menu == "person"
    ? t("personName")
    : menu == "fleet"
    ? t("fleetName")
    : menu == "address"
    ? t("addressName")
    : menu == "contact"
    ? t("contactName")
    : menu == "document"
    ? t("documentName")
    : menu == "card"
    ? t("cardNumber")
    : menu == "vehicle"
    ? t("licensePlate")
    : menu == "device"
    ? t("deviceOVid")
    : menu == "device-serial"
    ? t("serialId")
    : menu == "master-code"
    ? t("masterCodeName")
    : menu == "vehicle-model"
    ? t("vehicleModelName")
    : menu == "package"
    ? t("packageName")
    : menu == "user-account"
    ? t("userAccountName")
    : menu == "profile"
    ? t("profileName")
    : menu == "customer_lessee"
    ? t("renter-name")
    : "";
};

export const translateHeaderPopUp = (popUpType: string) => {
  switch (popUpType) {
    case "customer":
      return t("choose-customer-of-affiliation");

    case "vehicle":
      return t("choose-vehicle-in-affiliation");

    case "fleet":
      return t("choose-fleet-in-affiliation");

    case "person":
      return t("choose-person-in-affiliation");

    case "address":
      return t("choose-address");

    case "device":
      return t("choose-device-to-install");

    case "customer_lessee":
      return t("choose-renter");

    default:
      return "เลือก";
  }
};
