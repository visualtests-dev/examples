import React from "react";
import { StatusBadge } from "../../fixtures/StatusBadge.jsx";

export const StatusClock = () => {
  const utcTime = new Date().toISOString().slice(11, 19);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <StatusBadge color="#c8edcf">Ready for review</StatusBadge>
      <time data-clock dateTime={utcTime} style={{ font: "14px monospace" }}>{utcTime} UTC</time>
    </div>
  );
};

StatusClock.meta = { visualtests: { mask: ["[data-clock]"] } };
