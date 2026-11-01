"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const HEADER_HEIGHT = 20;

export const useHeaderState = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(() => {
    if (typeof window !== "undefined") {
      return window.scrollY > HEADER_HEIGHT;
    }
    return false;
  });

  const onScroll = () => setIsScrolled(window.scrollY > HEADER_HEIGHT);

  useEffect(() => {
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return !isHome || isScrolled;
};
