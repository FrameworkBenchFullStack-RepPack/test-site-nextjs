"use client";

import { useEffect, useState } from "react";
import { LiveDataEntry } from "@/utils/live/live-data-entry";

import s from "./Live.module.css";

type ConnectionState =
  | { state: "connecting" }
  | { state: "connected"; data: LiveDataEntry }
  | { state: "error"; message: string };

export default function Live() {
  const [state, setState] = useState<ConnectionState>({
    state: "connecting",
  });

  useEffect(() => {
    // Create EventSource connection
    const eventSource = new EventSource("/api/live");

    eventSource.onmessage = (event) => {
      const { first, second, third } = JSON.parse(event.data);
      if (
        typeof first === "string" &&
        typeof second === "string" &&
        typeof third === "string"
      ) {
        setState({ state: "connected", data: { first, second, third } });
      } else {
        setState({ state: "error", message: `Failed to parse: ${event.data}` });
      }
    };

    eventSource.onerror = () => {
      setState({ state: "error", message: `Connection error` });
      eventSource.close();
    };

    // Cleanup on unmount
    return () => {
      eventSource.close();
    };
  }, []);

  if (state.state === "error") return <p>{state.message}</p>;

  return (
    <table id="live-data" className={s.liveData}>
      <tbody>
        <tr>
          <td>{state.state === "connected" ? state.data.first : ""}</td>
          <td>{state.state === "connected" ? state.data.second : ""}</td>
          <td>{state.state === "connected" ? state.data.third : ""}</td>
        </tr>
      </tbody>
    </table>
  );
}
