    import { NextResponse } from "next/server";
    import redis from "@/lib/redis";
    import { error, log } from "@/lib/notification";

    export async function POST(request: Request) {
      try {
        const body = await request.json();
        log("Received Farcaster webhook", body);

        // Process the webhook data and update the application state
        await redis.set("farcaster_webhook_data", JSON.stringify(body));

        return NextResponse.json({ message: "Webhook processed successfully" });
      } catch (e) {
        error("Error processing Farcaster webhook", e);
        return NextResponse.json({ error: "Error processing webhook" }, { status: 500 });
      }
    }