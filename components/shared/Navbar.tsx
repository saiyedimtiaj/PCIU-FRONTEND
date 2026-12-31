import { getNavbarData } from "@/lib/api/navbar";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const { menus, socialLinks } = await getNavbarData();

  return <NavbarClient menus={menus} socialLinks={socialLinks} />;
}
