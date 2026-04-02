import { securityHeaders } from "@/assets/headers";
import liveData from "@/assets/liveData.json";
import { LiveDataEntry } from "@/utils/live/live-data-entry";
import { connection, NextRequest } from "next/server";

/** Encode text to bytes for stream */
const encoder = new TextEncoder();

type Client = ReadableStreamDefaultController;
const clients: Set<Client> = new Set();

let index = 0;
setInterval(() => {
  const entry: LiveDataEntry = {
    first: String(liveData[index][0]),
    second: String(liveData[index][1]),
    third: String(liveData[index][2]),
  };

  index = (index + 1) % liveData.length;

  for (const client of clients) {
    client.enqueue(encoder.encode(`data: ${JSON.stringify(entry)}\n\n`));
  }
}, 1000);

export async function GET(req: NextRequest) {
  await connection();

  const stream = new ReadableStream({
    start(controller) {
      clients.add(controller);
      controller.enqueue(encoder.encode(": connected\n\n"));

      // Cleanup on connection close
      req.signal.addEventListener("abort", () => {
        clients.delete(controller);
        controller.close();
      });
    },
  });

  const headers: Record<string, string> = {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-store, no-cache",
    Connection: "keep-alive",
  };
  for (const [name, value] of securityHeaders) {
    headers[name] = value;
  }

  return new Response(stream, {
    headers,
  });
}
