"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const NavbarWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  // Define paths where the Navbar should be hidden
  const hiddenPaths = ["/login", "/signup"];
  const shouldShowNavbar = !hiddenPaths.includes(pathname);

  if (!shouldShowNavbar) {
    return <>{children}</>; // Don't render the Navbar on hidden paths
  }
  return (
    <div>
      <Navbar />
      {children}
    </div>
  );
};

export default NavbarWrapper;
