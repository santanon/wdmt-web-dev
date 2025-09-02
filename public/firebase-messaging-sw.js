/* eslint-disable no-undef */
/* public/firebase-messaging-sw.js */
/* global self, importScripts, clients */

importScripts(
    "https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"
);
importScripts(
    "https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
    apiKey: "AIzaSyAslftp1FXbcPckakVgdu_UYGYRNZDW0jc",
    authDomain: "wdmt-web-dev.firebaseapp.com",
    projectId: "wdmt-web-dev",
    storageBucket: "wdmt-web-dev.firebasestorage.app",
    messagingSenderId: "559113472189",
    appId: "1:559113472189:web:6655c9d83b651440c70fd4",
    measurementId:
        "BJ6xT-wTmDzOq0WT-eIhFhpVsSDwgITNijnNHYHgzM79EYrWqHN-98HmRJMWYQZbVWzmA11jXWgwJI12Hw-phs4"
});

const messaging = firebase.messaging();

// ทำให้ SW ตัวใหม่ takeover ทันที ป้องกัน "no active Service Worker"
self.skipWaiting();
self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

// รองรับข้อความแบบ notification (payload.notification)
messaging.onBackgroundMessage((payload) => {
    console.log("[SW] onBackgroundMessage:", payload);
    const n = payload.notification || {};
    const title = n.title || "New message";
    const body = n.body || "";
    const icon = n.icon || n.image || "/favicon.ico";

    self.registration.showNotification(title, {
        body,
        icon,
        data: payload.data || {} // เก็บ data ไว้ใช้ตอนคลิก
    });
});

// เผื่อกรณีส่ง data-only message (ไม่มี notification)
self.addEventListener("push", (event) => {
    console.log("[SW] push event:", event?.data?.text());
    try {
        const payload = event.data ? event.data.json() : null;
        const n = payload?.notification || {};
        if (n.title || n.body) return; // onBackgroundMessage ดูแลแล้ว

        if (payload?.data) {
            const title = payload.data.title || "New message";
            const body = payload.data.body || "";
            const icon = payload.data.icon || "/favicon.ico";
            event.waitUntil(
                self.registration.showNotification(title, {
                    body,
                    icon,
                    data: payload.data
                })
            );
        }
    } catch (e) {
        // ignore
    }
});

// คลิก notification → โฟกัสแท็บเดิมถ้ามี ไม่งั้นเปิดใหม่
self.addEventListener("notificationclick", (event) => {
    console.log("[SW] notificationclick:", event.notification?.data);
    event.notification.close();
    const targetUrl = event.notification?.data?.click_action || "/";
    event.waitUntil(
        (async () => {
            const windowClients = await clients.matchAll({
                type: "window",
                includeUncontrolled: true
            });
            for (const wc of windowClients) {
                if (
                    "focus" in wc &&
                    wc.url &&
                    wc.url.includes(
                        new URL(targetUrl, self.location.origin).pathname
                    )
                ) {
                    return wc.focus();
                }
            }
            return clients.openWindow(targetUrl);
        })()
    );
});

