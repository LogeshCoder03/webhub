import { auth } from "@/auth";
import { connection } from "next/server";
import { NavbarButton } from "./ui/resizable-navbar";
import { ModeToggle } from "./ui/toggle-theme";
import { logOut } from '@/actions/authActions';

const NavbarAction = async () => {
  await connection();
  const session = await auth();
  return (
    <div className="flex items-center gap-4">
      {session?.user ? (
        <>
          <NavbarButton onClick={logOut}>LogOut</NavbarButton>
          <NavbarButton href="/dashboard" variant="secondary">
            Dashboard
          </NavbarButton>
        </>
      ) : !session?.user && (
        <>
          <NavbarButton variant="primary" href="/signup?mode=login">
            Login
          </NavbarButton>
          <NavbarButton variant="dark" href="/signup?mode=signup">
            SignUp
          </NavbarButton>
        </>
      )
      }
      {session?.user?.isSuperUser! && (
        <NavbarButton variant="secondary" href="/admin/users">
          Admin
        </NavbarButton>
      )}
      <ModeToggle />
    </div>
  );
};

export default NavbarAction;
