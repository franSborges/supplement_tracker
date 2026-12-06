self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  const data = event.data?.json() ?? {};

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Supplement Tracker",
      {
        body: data.body || "Você tem um lembrete!",
        tag: "supplement-reminder",
      }
    )
  );
});