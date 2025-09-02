import { getToken, onMessage, deleteToken } from "firebase/messaging";
import { getId } from "firebase/installations";
import { messagingPromise, installations } from "./firebase";

export async function getDeviceId(): Promise<string> {
    const fid = await getId(installations);
    return fid;
}

export async function resetFcmToken() {
    const m = await messagingPromise;
    if (!m) return;
    try { 
        await deleteToken(m); 
        console.log('delete token success');
    } catch (e) {
        console.log('refresh fcm token error ');
    }
}

const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY as string;
async function ensureActiveServiceWorker(): Promise<ServiceWorkerRegistration> {
    const reg = await navigator.serviceWorker.register("/firebase-messaging-sw.js", { scope: "/" });
    const readyReg = await navigator.serviceWorker.ready;

    if (!navigator.serviceWorker.controller) {
        sessionStorage.getItem("__sw_reloaded") || (sessionStorage.setItem("__sw_reloaded", "1"), location.reload());
    }

    return readyReg || reg;
}

export async function requestFcmToken() {
    const messaging = await messagingPromise;
    if (!messaging) return null;
    if (Notification.permission === 'denied') {
        console.warn('Notifications permission blocked by user.');
        return null;
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;
    const swReg = await ensureActiveServiceWorker();

    try {
        const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
        return token;
    } catch (e) {
        console.error('getToken error:', e);
        return null;
    }
}

export async function onForegroundMessage(
    handler: (payload: import("firebase/messaging").MessagePayload) => void
) {
    const messaging = await messagingPromise;
    if (!messaging) return;
    onMessage(messaging, handler);
}

type DownloadMsg = { url: string; filename?: string; extension?: string };

function safeParse<T>(s?: string | null): T | null {
    if (!s) return null;
    try { return JSON.parse(s) as T; } catch { return null; }
}

export async function downloadFile(url: string, fileName?: string) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Download failed: ${res.status}`);
        const blob = await res.blob();
    
        const href = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = href;
        a.download = fileName ?? "download";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(href);
    } catch (e) {
        console.warn("[FCM] CORS/Fetch failed, fallback to navigation:", e);
        window.location.assign(url);
    }
}  


export function listenFcmAndAutoDownload() {
    onForegroundMessage(async (payload) => {
        console.log('onForegroundMessage ', payload);
        const bodyObj = safeParse<DownloadMsg>(payload.data?.body);
        const url = bodyObj?.url;
        if (!url) return;

        const suggestedName = bodyObj.filename || (bodyObj.extension ? `download.${bodyObj.extension}` : undefined);

        try {
            await downloadFile(url, suggestedName);
            console.log("[FCM] downloaded:", url);
        } catch (err) {
            console.error("[FCM] download failed, opening in new tab:", err);
            window.open(url, "_blank");
        }
    });
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.addEventListener("message", async (event) => {
        const type = event.data?.type;
        if (type !== "FCM_MESSAGE" && type !== "DOWNLOAD_FILE") return;

        const rawBody =
            event.data?.payload?.data?.body ??
            event.data?.body ??
            null;

        const bodyObj = safeParse<DownloadMsg>(rawBody);
        const url = bodyObj?.url;
        if (!url) return;

        const suggestedName =
            bodyObj.filename || (bodyObj.extension ? `download.${bodyObj.extension}` : undefined);

        try {
            await downloadFile(url, suggestedName);
            console.log("[FCM][SW->page] downloaded:", url);
        } catch (err) {
            console.error("[FCM][SW->page] download failed, opening in new tab:", err);
            window.open(url, "_blank");
        }
        });
    }
}
