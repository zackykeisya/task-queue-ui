import { useEffect } from "react";

/**
 * WebSocket hook (REAL MODE)
 * Tidak emit event sendiri
 */
export default function useTaskSocket(onEvent, setConnectionStatus) {
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws/tasks");

    ws.onopen = () => {
      console.log("✅ WebSocket connected");
      setConnectionStatus?.("connected");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onEvent(data);
      } catch (e) {
        console.error("Invalid WS message", e);
      }
    };

    ws.onerror = () => {
      setConnectionStatus?.("error");
    };

    ws.onclose = () => {
      setConnectionStatus?.("disconnected");
    };

    return () => ws.close();
  }, [onEvent, setConnectionStatus]);
}
