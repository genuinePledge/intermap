import { Ion, type Viewer } from "cesium";

export const CESIUM_ION_TOKEN: string =
  import.meta.env.VITE_CESIUM_ION_TOKEN ?? Ion.defaultAccessToken;

export const DEFAULT_VIEWER_OPTIONS: Viewer.ConstructorOptions = {
  animation: false,
  baseLayerPicker: false,
  fullscreenButton: false,
  geocoder: false,
  homeButton: false,
  infoBox: false,
  sceneModePicker: false,
  selectionIndicator: false,
  timeline: false,
  navigationHelpButton: false,
  navigationInstructionsInitiallyVisible: false,
};

export function initializeCesiumIon(): void {
  Ion.defaultAccessToken = CESIUM_ION_TOKEN;
}
