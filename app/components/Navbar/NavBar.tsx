"use client";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function NavBar() {
  return (
    <header className="bg-background-o  container-padding">
      <DesktopNav />
      <MobileNav />
    </header>
  );
}
