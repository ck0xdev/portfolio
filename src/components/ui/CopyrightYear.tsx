"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function CopyrightYear() {
  const year = useSyncExternalStore(noopSubscribe, getClientYear, getServerYear);
  return <>{year}</>;
}
