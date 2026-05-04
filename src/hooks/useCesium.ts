import { createContext, useContext } from "react";
import type { Viewer } from "cesium";

export interface CesiumContextValue {
  viewer: Viewer | null;
}

export const CesiumContext = createContext<CesiumContextValue>({
  viewer: null,
});

export function useCesium(): Viewer | null {
  const ctx = useContext(CesiumContext);
  if (ctx === undefined) {
    throw new Error("useCesium must be used within a CesiumProvider");
  }
  return ctx.viewer;
}
