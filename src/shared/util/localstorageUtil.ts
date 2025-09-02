import i18n from "i18next";

export const getUserInfo = () => {
    const raw = localStorage.getItem("userInfo");
    const userInfo = raw
        ? JSON.parse(decodeURIComponent(atob(raw ?? "{}")))
        : null;
    return userInfo ?? null;
};
export const getUserInfoKey = (key: string) => {
    const raw = localStorage.getItem("userInfo");
    const userInfo = raw
        ? JSON.parse(decodeURIComponent(atob(raw ?? "{}")))
        : null;
    return userInfo ? userInfo[key] : null;
};

export const getLang = () => {
    if (i18n.language.split("-")[0] === "zh") return "CN";
    return i18n.language.split("-")[0].toUpperCase();
};

