import { IDropdown } from "components/components/dropdown/DropDown";

export const formatSalary = (salary: number, minimumFractionDigits = 2) =>
    salary
        .toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: minimumFractionDigits
        })
        .replace("$", "");
export const formatInteger = (salary: number) =>
    Math.floor(salary).toLocaleString();

export const twoDigit = (a: number) => ("0" + a).slice(-2);

export const forceDecimalPoints = (value: number, forceDigit = 8) => {
    if (typeof value !== "number") return value;
    const fixedString = value.toFixed(forceDigit);
    const fixedNumber = parseFloat(fixedString).toString();
    return Number(fixedNumber).toFixed(forceDigit);
};

export const formatDate = (timestamp: number | string, isThaiYear = false) => {
    const crrDate = new Date(timestamp.toString().replace("Z", ""));
    return `${twoDigit(crrDate.getDate())}/${twoDigit(
        crrDate.getMonth() + 1
    )}/${crrDate.getFullYear() + (isThaiYear ? 543 : 0)}`;
};

export const formatDateTime = (
    timestamp: number | string,
    isThaiYear = false
) => {
    const crrDate = new Date(timestamp.toString().replace("Z", ""));
    return `${twoDigit(crrDate.getDate())}/${twoDigit(
        crrDate.getMonth() + 1
    )}/${crrDate.getFullYear() + (isThaiYear ? 543 : 0)} ${twoDigit(
        crrDate.getHours()
    )}:${twoDigit(crrDate.getMinutes())}`;
};

export const formatDateTime2 = (
    timestamp: number | string,
    isThaiYear = false
) => {
    const crrDate = new Date(timestamp.toString().replace("Z", ""));
    return `${twoDigit(crrDate.getDate())}/${twoDigit(
        crrDate.getMonth() + 1
    )}/${crrDate.getFullYear() + (isThaiYear ? 543 : 0)} ${twoDigit(
        crrDate.getHours()
    )}:${twoDigit(crrDate.getMinutes())}:${twoDigit(crrDate.getSeconds())}`;
};
export const formatTime = (timestamp: number | string) => {
    const crrDate = new Date(timestamp.toString().replace("Z", ""));
    return `${twoDigit(crrDate.getHours())}:${twoDigit(
        crrDate.getMinutes()
    )}:${twoDigit(crrDate.getSeconds())}`;
};

interface IResult {
    text: string | number;
    id: string | number;
}

export const formatDDL = (list: IResult[]): IDropdown[] => {
    return list.map(({ text, id }: IResult) => ({ label: text, value: id }));
};

export const uniqueArray = (array: any[]): any[] => {
    return Array.from(new Set(array));
};

export const downloadBase64ToXLSX = (
    base64: string,
    fileName = "export.xlsx"
) => {
    // Assuming `base64` might include a MIME type prefix; strip it off if present
    const base64Data = base64.split(";base64,").pop();

    if (!base64Data) {
        console.error("Invalid or missing base64 data.");
        return;
    }

    try {
        // Decode base64 (convert to binary)
        const byteCharacters = atob(base64Data.replace(/\s/g, "")); // Also remove any whitespace
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        const fileBlob = new Blob([byteArray], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });

        // Create a download link
        const objectURL = URL.createObjectURL(fileBlob);

        // Trigger the download
        const link = document.createElement("a");
        link.href = objectURL;
        link.download = fileName; // Set the file name for the download
        document.body.appendChild(link); // Required for Firefox
        link.click();

        // Clean up
        setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(objectURL);
        }, 0);
        return true;
    } catch (error) {
        console.error("Error decoding base64 string:", error);
        return false;
    }
};

export const debounce = (callback: () => void, delay: number) => {
    let timer: NodeJS.Timeout;
    return () => {
        clearTimeout(timer);
        timer = setTimeout(callback, delay);
    };
};

export const formatDateTime3 = (
    timestamp: string,
    isThaiYear = false,
    locale = "en"
) => {
    const date = new Date(timestamp);
    const options: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    };

    const formattedDate = new Intl.DateTimeFormat(locale, options).format(date);

    if (locale === "th" && isThaiYear) {
        const thaiYear = date.getFullYear() + 543;
        return formattedDate.replace(
            date.getFullYear().toString(),
            thaiYear.toString()
        );
    } else if (locale === "en") {
        const day = date.getDate();
        const month = date.toLocaleString("en", { month: "long" });
        const year = date.getFullYear();
        const time = formattedDate.split(", ")[1].replace(year.toString(), "");
        return `${day} ${month} ${year} ${time}`;
    }

    return formattedDate;
};

