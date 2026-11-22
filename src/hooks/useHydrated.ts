"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Returns `false` during server rendering and hydration, and `true` after
 * hydration. Use it to recompute time-dependent values with the visitor's
 * clock without differing from the server HTML on the first render.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
