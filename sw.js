self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => self.clients.claim());
self.addEventListener("fetch", () => {});
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  const titel = data.title || "Nieuwe verlofaanvraag";
  const opties = {
    body: data.body || "Er staat een nieuwe aanvraag klaar.",
    icon: "logo.png",
    badge: "logo.png",
    data: { url: data.url || "manager.html" }
  };
  event.waitUntil(self.registration.showNotification(titel, opties));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const doelUrl = event.notification.data?.url || "manager.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((vensters) => {
      for (const v of vensters) {
        if (v.url.includes("manager.html") && "focus" in v) return v.focus();
      }
      if (clients.openWindow) return clients.openWindow(doelUrl);
    })
  );
});
