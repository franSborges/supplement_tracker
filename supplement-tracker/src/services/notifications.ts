// export async function testNotification(): Promise<void> {
//   if (
//     !("Notification" in window) ||
//     !("serviceWorker" in navigator)
//   ) {
//     throw new Error("Notificações não suportadas");
//   }

//   const permission = await Notification.requestPermission();

//   if (permission !== "granted") {
//     throw new Error("Permissão não concedida");
//   }

//   const registration = await navigator.serviceWorker.ready;

//   await registration.showNotification("Supplement Tracker", {
//     body: "Está na hora de tomar sua creatina!",
//     tag: "supplement-test",
//   });
// }


const VAPID_PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export async function subscribeToPush(): Promise<PushSubscription> {
  if (!VAPID_PUBLIC_KEY) {
    throw new Error("Chave não configurada");
    
  }
  
  const registration = await navigator.serviceWorker.ready;

  const existingSubscription =
    await registration.pushManager.getSubscription();

  if (existingSubscription) {
    return existingSubscription;
  }

  return registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: VAPID_PUBLIC_KEY,
  });
}