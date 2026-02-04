"use client";

import { createContext, useContext, useState } from "react";

type NavigatorContextType = {
  isOpen: boolean;
  toggleNav: () => void;
};

const NavigatorContext = createContext<NavigatorContextType | undefined>(
  undefined
);

export const NavigatorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <NavigatorContext.Provider value={{ isOpen, toggleNav }}>
      {children}
    </NavigatorContext.Provider>
  );
};

export function useContextNavigator() {
  const context = useContext(NavigatorContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}
