import React from "react";
import { StatusBadge } from "./StatusBadge.jsx";

export const Ready = () => <StatusBadge color="#c8edcf">Ready for review</StatusBadge>;
export const Waiting = () => <StatusBadge color="#f4e1ae">Waiting for screenshots</StatusBadge>;
