import * as webpush from "web-push";
import { readFileSync } from "node:fs"


const {
    VAPID_SUBJECT,
    VITE_PUBLIC_KEY,
    VITE_PRIVATE_KEY,
} = process.env


webpush.setVapidDetails(
    VAPID_SUBJECT,
    VITE_PUBLIC_KEY,
    VITE_PRIVATE_KEY
)

const device = process.argv[2] || "iphone"


const subscription = JSON.parse(
    readFileSync(`subscriptions/${device}.json`, "utf-8")
)

const payload = JSON.stringify({
    title: "Supplement Tracker",
    body: "Está na hora de tomar sua creatina!"
})


try {
    const response = await webpush.sendNotification(
        subscription,
        payload,
        { TTL: 60 }
    )

    console.log("Notificação enviada:", response.statusCode)
} catch (error) {
    console.error("Erro ao enviar:", error.statusCode, error.body)
}