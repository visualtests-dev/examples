import React from "react";

export function StatusBadge({ children, color }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      background: color,
      color: "#172b21",
      font: "600 16px system-ui, sans-serif",
    }}>
      {children}
    </span>
  );
}
