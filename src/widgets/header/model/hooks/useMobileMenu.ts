"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";

interface MenuState {
  pathname: string;
  isOpen: boolean;
}

export function useMobileMenu(containerRef: RefObject<HTMLElement | null>) {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuState>({
    pathname,
    isOpen: false,
  });

  // Keeping the route in state resets the menu on navigation without an effect.
  const isOpen = menu.pathname === pathname && menu.isOpen;

  const close = useCallback(() => {
    setMenu({ pathname, isOpen: false });
  }, [pathname]);

  const toggle = useCallback(() => {
    setMenu((current) => ({
      pathname,
      isOpen: !(current.pathname === pathname && current.isOpen),
    }));
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen, close, containerRef]);

  return { isOpen, toggle, close };
}
