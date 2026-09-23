import { useContext, useEffect, useRef, useState } from "react";

import style from "./style.module.css";
import { UserContext } from "../../context/Context";

const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1080;

function SlideCanvas({ children, editorArea}) {
    const {apresentando} = useContext(UserContext);
  const viewportRef = useRef(null);

  const [scale, setScale] = useState(1);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;

      const scaleX = width / CANVAS_WIDTH;
      const scaleY = height / CANVAS_HEIGHT;

      const newScale = Math.min(scaleX, scaleY);

      setScale(newScale);
    });

    observer.observe(viewport);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={viewportRef} className={style.slideViewport} >
      <div
        className={style.slideCanvas}
        style={{
          transform: `scale(${scale})`,}}
      >
        {children}
      </div>
    </div>
  );
}

export default SlideCanvas;
