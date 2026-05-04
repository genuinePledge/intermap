import { useRef, useEffect, useState, type FC } from "react";
import { Viewer } from "cesium";
import type { Viewer as CesiumViewerType } from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
import {
  DEFAULT_VIEWER_OPTIONS,
  initializeCesiumIon,
} from "../../config/cesium";
import { CesiumContext } from "../../hooks/useCesium";

interface CesiumViewerProps {
  viewerOptions?: Partial<CesiumViewerType.ConstructorOptions>;
  className?: string;
}

const CesiumViewer: FC<CesiumViewerProps> = ({
  viewerOptions,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const initializedRef = useRef(false);
  const [viewer, setViewer] = useState<Viewer | null>(null);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const container = containerRef.current;
    if (!container) return;

    initializeCesiumIon();

    const cesiumViewer = new Viewer(container, {
      ...DEFAULT_VIEWER_OPTIONS,
      ...viewerOptions,
    });

    viewerRef.current = cesiumViewer;
    setViewer(cesiumViewer);

    const handleResize = () => {
      cesiumViewer.resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cesiumViewer.destroy();
      viewerRef.current = null;
      setViewer(null);
      initializedRef.current = false;
    };
    // viewerOptions intentionally excluded — viewer is expensive to recreate
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <CesiumContext.Provider value={{ viewer }}>
      <div
        ref={containerRef}
        className={`absolute top-0 left-0 w-full h-full overflow-hidden ${className}`}
      />
    </CesiumContext.Provider>
  );
};

export default CesiumViewer;
