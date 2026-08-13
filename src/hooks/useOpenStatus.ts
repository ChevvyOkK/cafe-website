import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "../data/cafeInfo";

/** Re-evaluates open/closed status every minute */
export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(() => getOpenStatus());

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  return status;
}
