import Link from "next/link";
import TopbarAuth from "./TopbarAuth";
import { getNavbarData, type NavbarSocialSetting } from "@/lib/api/navbar";
import NavbarSocialIcon from "./NavbarSocialIcon";
import { isExternalNavbarUrl, resolveNavbarHref } from "@/lib/navbar-links";
import type { MenuItem } from "@/types/menu";

const TopbarSocialLinks = ({ links }: { links: NavbarSocialSetting[] }) => {
  const validLinks = links.filter((link) =>
    isExternalNavbarUrl(link.value.trim()),
  );
  if (validLinks.length === 0) return null;

  return (
    <div
      className="flex items-center gap-4"
      role="group"
      aria-label="Social media"
    >
      {validLinks.map((link) => (
        <a
          key={link.key}
          href={link.value.trim()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.key} (opens in a new tab)`}
          className="rounded-sm transition-colors hover:text-[#f5b71d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b71d]"
        >
          <NavbarSocialIcon platform={link.key} className="text-base" />
        </a>
      ))}
    </div>
  );
};

const TopbarMenuLink = ({ item }: { item: MenuItem }) => {
  const destination = resolveNavbarHref(item.slug);
  if (!destination) return null;
  const className = "transition-colors hover:text-[#f5b71d]";

  return destination.external ? (
    <a
      href={destination.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.name} (opens in a new tab)`}
      className={`${className} rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b71d]`}
    >
      {item.name}
    </a>
  ) : (
    <Link
      href={destination.href}
      className={`${className} rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b71d]`}
    >
      {item.name}
    </Link>
  );
};

const Topbar = async () => {
  const { menus, socialLinks } = await getNavbarData();
  const topHeaderItems = (menus?.topHeader ?? []).filter(
    (item) => item.location === "TOP_HEADER" && item.isActive,
  );

  return (
    <div className="hidden lg:block bg-[#182a8b] text-white py-2 ">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center text-sm">
          <div className="justify-self-start">
            <TopbarSocialLinks links={socialLinks} />
          </div>
          <div className="flex items-center justify-self-center gap-6">
            {topHeaderItems.map((item) => (
              <TopbarMenuLink key={item.id} item={item} />
            ))}
          </div>
          <div className="flex items-center justify-self-end gap-4">
            <TopbarAuth />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
