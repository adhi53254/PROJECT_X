import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";

function BackendStatus() {
  const [status, setStatus] = useState("CHECKING");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkBackendHealth()
      .then(() => {
        setStatus("● BACKEND CONNECTED");
        setConnected(true);
      })
      .catch(() => {
        setStatus("● BACKEND OFFLINE");
        setConnected(false);
      });
  }, []);

  return (
    <span
      className="status"
      style={{
        color: connected ? "#72dcb4" : "#ff8585",
        borderColor: connected ? "#245442" : "#743d3d",
      }}
    >
      {status}
    </span>
  );
}

export default BackendStatus;
