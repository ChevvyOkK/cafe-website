import { useEffect, useRef, useState } from "react";

interface ScrollDirectionState {
  direction: "up" | "down";
  scrollY: number;
  isScrolled: boolean;
}

/** Tracks scroll direction and position for navbar hide/show behavior */
export function useScrollDirection(threshold = 80): ScrollDirectionState {
  const [state, setState] = useState<ScrollDirectionState>({
    direction: "up",
    scrollY: 0,
    isScrolled: false,
  });
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const direction = y > lastY.current ? "down" : "up";
      lastY.current = y;
      setState({
        direction,
        scrollY: y,
        isScrolled: y > threshold,
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return state;
}
