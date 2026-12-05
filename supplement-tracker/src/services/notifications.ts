export async function testNotification(): Promise<void> {
  if (
    !("Notification" in window) ||
    !("serviceWorker" in navigator)
  ) {
    throw new Error("Notificações não suportadas");
  }

  const permission = await Notification.requestPermission();

  if (permission !== "granted") {
    throw new Error("Permissão não concedida");
  }

  const registration = await navigator.serviceWorker.ready;

  await registration.showNotification("Supplement Tracker", {
    body: "Está na hora de tomar sua creatina!",
    tag: "supplement-test",
  });
}