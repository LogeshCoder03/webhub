import {
  Navbar,
  NavbarLogo,
  NavBody,
  NavItems,
} from "@/components/ui/resizable-navbar";
import { navItems } from "@/lib/constants";
import MobileNavbar from "./MobileNavbar";
import { Skeleton } from "./ui/skeleton";
import NavbarAction from "./NavbarAction";
import { Suspense } from "react";

const NavigartionBar = async () => {
  return (
    <Navbar className="fixed top-0">
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} />
        <Suspense fallback={
        <div className="flex gap-4">
            <Skeleton className="h-8 w-25"/>
            <Skeleton className="h-8 w-25"/>
        </div>}>
            <NavbarAction/>
        </Suspense>
      </NavBody>
      <MobileNavbar />
    </Navbar>
  );
};

export default NavigartionBar;
