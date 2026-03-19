"use client";

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/**
 * useHasMounted()
 * A hydration-safe hook to detect if the component has mounted on the client.
 * Uses useSyncExternalStore to avoid 'cascading render' lint errors and performance hits.
 */
export function useHasMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
