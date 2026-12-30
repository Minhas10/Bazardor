"use client";

import { Toaster } from "react-hot-toast";

// One <Toaster /> in the root layout (SPEC section 9).
export default function ToasterProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          borderRadius: "8px",
          background: "#fafcfa",
          color: "#1d271f",
          border: "1px solid #e1e8e1",
          fontSize: "14px",
          fontFamily: "inherit",
        },
      }}
    />
  );
}
