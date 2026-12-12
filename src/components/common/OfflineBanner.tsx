"use client";

import { useSyncExternalStore } from "react";

const subscribeToNetwork = (onChange: () => void) => {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);

  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
};

const getNetworkStatus = () => navigator.onLine;
const getServerNetworkStatus = () => true;

export default function OfflineBanner() {
  const isOnline = useSyncExternalStore(
    subscribeToNetwork,
    getNetworkStatus,
    getServerNetworkStatus,
  );

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-error-extraLight px-4 py-2 text-center text-xs text-error lg:text-sm"
    >
      اتصال اینترنت برقرار نیست. برخی امکانات ممکن است در دسترس نباشند.
    </div>
  );
}
