"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/app/(auth)/actions";
import { cn } from "@/lib/utils";
import { clearNavSession, useNavSession } from "./use-nav-session";
import NavbarSocialIcon from "./NavbarSocialIcon";
import { isExternalNavbarUrl, resolveNavbarHref } from "@/lib/navbar-links";
import type { NavbarSocialSetting } from "@/lib/api/navbar";
import type { HomeMenus, MenuItem } from "@/types/menu";

interface NavbarClientProps {
  menus: HomeMenus | null;
  socialLinks: NavbarSocialSetting[];
}

const activeChildren = (item: MenuItem) =>
  (item.children ?? []).filter(
    (child) => child.isActive && child.name.trim() && child.slug.trim(),
  );

function isCurrentNavbarPage(slug: string, pathname: string | null) {
  const destination = resolveNavbarHref(slug);
  if (!destination || destination.external || !pathname) return false;
  if (/[?#]/.test(destination.href)) return false;

  const destinationPath = destination.href || "/";
  const normalizedDestination =
    destinationPath.length > 1
      ? destinationPath.replace(/\/+$/, "")
      : destinationPath;
  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  return normalizedDestination === normalizedPathname;
}

function MenuLink({
  item,
  className,
  onClick,
  title,
  highlightCurrentPage = true,
}: {
  item: MenuItem;
  className: string;
  onClick?: () => void;
  title?: string;
  highlightCurrentPage?: boolean;
}) {
  const pathname = usePathname();
  const destination = resolveNavbarHref(item.slug);
  if (!destination) return null;
  const isCurrentPage = isCurrentNavbarPage(item.slug, pathname);
  const linkClassName = cn(
    className,
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182a8b] focus-visible:ring-offset-2",
    isCurrentPage && highlightCurrentPage && "font-semibold text-[#182a8b]",
  );

  return destination.external ? (
    <a
      href={destination.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.name} (opens in a new tab)`}
      className={linkClassName}
      title={title}
      onClick={onClick}
    >
      {item.name}
    </a>
  ) : (
    <Link
      href={destination.href}
      className={linkClassName}
      aria-current={isCurrentPage ? "page" : undefined}
      title={title}
      onClick={onClick}
    >
      {item.name}
    </Link>
  );
}

function DesktopMenuList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="w-60 py-2">
      {items.map((item) => (
        <DesktopMenuItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

function DesktopMegaMenuColumn({ item }: { item: MenuItem }) {
  const children = activeChildren(item);

  return (
    <div className="min-w-0">
      <h3 className="mb-4 border-b border-[#182a8b]/15 pb-2">
        <MenuLink
          item={item}
          title={item.name}
          className="mx-[-0.5rem] block rounded-md px-2 py-1 whitespace-normal break-words font-bold text-sm leading-snug text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b]"
        />
      </h3>
      {children.length > 0 ? (
        <ul className="space-y-1">
          {children.map((child) =>
            activeChildren(child).length > 0 ? (
              <DesktopMenuItem key={child.id} item={child} />
            ) : (
              <li key={child.id}>
                <MenuLink
                  item={child}
                  className="mx-[-0.5rem] block rounded-md px-2 py-1.5 text-sm font-medium text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:font-semibold"
                />
              </li>
            ),
          )}
        </ul>
      ) : null}
    </div>
  );
}

function DesktopMegaMenu({
  quickLinks,
  groups,
}: {
  quickLinks: MenuItem[];
  groups: MenuItem[];
}) {
  return (
    <div className="w-[810px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain p-6">
      {quickLinks.length > 0 ? (
        <div className="mb-6 flex flex-wrap gap-x-4 gap-y-1 border-b border-[#182a8b]/10 pb-4">
          {quickLinks.map((link) => (
            <MenuLink
              key={link.id}
              item={link}
              className="mx-[-0.5rem] rounded-md px-2 py-1 text-sm font-semibold text-[#182a8b] transition-colors hover:bg-[#d1d4e4]"
            />
          ))}
        </div>
      ) : null}
      <div className="grid grid-cols-3 gap-8">
        {groups.map((group) => (
          <DesktopMegaMenuColumn key={group.id} item={group} />
        ))}
      </div>
    </div>
  );
}

function DesktopMenuItem({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const children = activeChildren(item);
  const isCurrentPage = isCurrentNavbarPage(item.slug, pathname);
  const submenuId = `desktop-submenu-${item.id}`;

  if (children.length === 0) {
    return (
      <li>
        <MenuLink
          item={item}
          className={cn(
            "block rounded-md px-4 py-2.5 text-sm font-medium text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:font-semibold",
            isCurrentPage && "bg-[#d1d4e4] font-semibold",
          )}
        />
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
    >
      <div
        className={cn(
          "flex items-center rounded-md transition-colors hover:bg-[#d1d4e4] focus-within:bg-[#d1d4e4]",
          (open || isCurrentPage) && "bg-[#d1d4e4]",
        )}
      >
        <MenuLink
          item={item}
          className="min-w-0 flex-1 rounded-l-md px-4 py-2.5 text-sm text-[#182a8b] transition-colors hover:bg-transparent hover:text-[#182a8b]"
        />
        <button
          type="button"
          ref={triggerRef}
          aria-label={`${open ? "Close" : "Open"} ${item.name} submenu`}
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls={submenuId}
          className="rounded-r-md px-3 py-2.5 text-[#182a8b]/70 transition-colors hover:bg-transparent hover:text-[#182a8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#182a8b]"
          onClick={() => setOpen((current) => !current)}
        >
          <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
        </button>
      </div>
      <div
        id={submenuId}
        aria-hidden={!open}
        className={`absolute left-full top-0 z-10 rounded-lg border border-[#182a8b]/10 border-l-2 border-l-[#182a8b] bg-card shadow-xl transition-opacity ${
          open
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <DesktopMenuList items={children} />
      </div>
    </li>
  );
}

function DesktopDropdownNavItem({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const children = activeChildren(item);
  const groups = children.filter((child) => activeChildren(child).length > 0);
  const quickLinks = children.filter(
    (child) => activeChildren(child).length === 0,
  );
  const isMegaMenu = groups.length > 0;

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    };
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !isMegaMenu) {
      if (panelRef.current) {
        panelRef.current.style.left = "";
      }
      return;
    }

    const positionPanel = () => {
      const dropdown = dropdownRef.current;
      const panel = panelRef.current;
      if (!dropdown || !panel) return;

      const dropdownRect = dropdown.getBoundingClientRect();
      const panelWidth = panel.getBoundingClientRect().width;
      const minimumLeft = 16;
      const maximumLeft = Math.max(
        minimumLeft,
        window.innerWidth - panelWidth - minimumLeft,
      );
      const centeredLeft =
        dropdownRect.left + dropdownRect.width / 2 - panelWidth / 2;
      const viewportLeft = Math.min(
        Math.max(centeredLeft, minimumLeft),
        maximumLeft,
      );

      panel.style.left = `${Math.round(viewportLeft - dropdownRect.left)}px`;
    };

    positionPanel();
    window.addEventListener("resize", positionPanel);
    return () => window.removeEventListener("resize", positionPanel);
  }, [open, isMegaMenu]);

  const openMenu = () => setOpen(true);
  const closeMenu = () => setOpen(false);

  return (
    <div
      ref={dropdownRef}
      className="relative flex h-full items-center"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
    >
      <div
        className={cn(
          "group relative flex h-9 items-center rounded-md border-b-2 border-transparent transition-colors hover:border-[#182a8b] hover:bg-[#d1d4e4] focus-within:border-[#182a8b] focus-within:bg-[#d1d4e4]",
          open && "border-[#182a8b] bg-[#d1d4e4]",
        )}
      >
        <MenuLink
          item={item}
          highlightCurrentPage={false}
          onClick={closeMenu}
          className="relative flex h-full items-center rounded-l-md px-3 text-sm font-semibold text-[#182a8b] transition-colors hover:bg-transparent"
        />
        <button
          type="button"
          ref={triggerRef}
          aria-label={`${open ? "Close" : "Open"} ${item.name} menu`}
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls={`desktop-nav-menu-${item.id}`}
          className="h-full rounded-r-md px-1.5 text-[#182a8b] transition-colors hover:bg-transparent hover:text-[#182a8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#182a8b]"
          onClick={() => setOpen((current) => !current)}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-0 w-0 border-x-[3px] border-x-transparent border-t-[4px] border-t-current transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
      <div
        id={`desktop-nav-menu-${item.id}`}
        ref={panelRef}
        aria-hidden={!open}
        className={`absolute top-full left-0 pt-0 transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1"
        }`}
      >
        <div
          className={cn(
            "rounded-b-xl border border-[#182a8b]/10 border-t-2 border-t-[#182a8b] bg-card shadow-xl",
            isMegaMenu
              ? "overflow-visible"
              : "max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain",
          )}
          onClick={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest("a[href]")
            ) {
              setOpen(false);
            }
          }}
        >
          {isMegaMenu ? (
            <DesktopMegaMenu quickLinks={quickLinks} groups={groups} />
          ) : (
            <DesktopMenuList items={children} />
          )}
        </div>
      </div>
    </div>
  );
}

function DesktopNavLink({ item }: { item: MenuItem }) {
  return (
    <div className="relative flex h-full items-center">
      <div className="relative flex h-9 items-center rounded-md border-b-2 border-transparent transition-colors hover:border-[#182a8b] hover:bg-[#d1d4e4] focus-within:border-[#182a8b] focus-within:bg-[#d1d4e4]">
        <MenuLink
          item={item}
          highlightCurrentPage={false}
          className="relative flex h-full items-center rounded-md px-3 text-sm font-semibold text-[#182a8b] transition-colors hover:bg-transparent"
        />
      </div>
    </div>
  );
}

function MobileMenuItem({
  item,
  onNavigate,
}: {
  item: MenuItem;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const children = activeChildren(item);
  const isCurrentPage = isCurrentNavbarPage(item.slug, pathname);

  if (children.length === 0) {
    return (
      <li>
        <MenuLink
          item={item}
          className={`block rounded-md px-2 py-3 font-semibold text-[#182a8b] transition-colors hover:bg-[#d1d4e4] ${
            isCurrentPage ? "bg-[#d1d4e4]" : ""
          }`}
          onClick={onNavigate}
        />
      </li>
    );
  }

  return (
    <li>
      <div
        className={`flex items-center rounded-md transition-colors hover:bg-[#d1d4e4] focus-within:bg-[#d1d4e4] ${
          open || isCurrentPage ? "bg-[#d1d4e4]" : ""
        }`}
      >
        <MenuLink
          item={item}
          className="min-w-0 flex-1 rounded-l-md px-2 py-3 font-semibold text-[#182a8b] transition-colors hover:bg-transparent"
          onClick={onNavigate}
        />
        <button
          type="button"
          aria-label={`${open ? "Close" : "Open"} ${item.name} submenu`}
          aria-expanded={open}
          aria-controls={`mobile-submenu-${item.id}`}
          className="rounded-r-md p-3 text-[#182a8b] transition-colors hover:bg-transparent hover:text-[#182a8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#182a8b]"
          onClick={() => setOpen((current) => !current)}
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <ul
        id={`mobile-submenu-${item.id}`}
        hidden={!open}
        className="ml-2 mt-1 rounded-r-lg bg-[#182a8b]/5 pl-3"
      >
        {children.map((child) => (
          <MobileMenuItem key={child.id} item={child} onNavigate={onNavigate} />
        ))}
      </ul>
    </li>
  );
}

function SocialLinks({
  links,
  className,
}: {
  links: NavbarSocialSetting[];
  className: string;
}) {
  const visibleLinks = links.filter((link) =>
    isExternalNavbarUrl(link.value.trim()),
  );
  if (visibleLinks.length === 0) return null;

  return (
    <div className={className} role="group" aria-label="Social media">
      {visibleLinks.map((link) => {
        const href = link.value.trim();

        return (
          <a
            key={link.key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.key}
            className="rounded-full transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b]"
          >
            <NavbarSocialIcon platform={link.key} className="text-xl" />
          </a>
        );
      })}
    </div>
  );
}

export default function NavbarClient({
  menus,
  socialLinks,
}: NavbarClientProps) {
  const session = useNavSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuOverlayRef = useRef<HTMLDivElement>(null);
  const mobileMenuPanelRef = useRef<HTMLElement>(null);
  const headerItems = (menus?.header ?? []).filter(
    (item) =>
      item.location === "HEADER" &&
      item.type === "ACADEMICS" &&
      item.isActive &&
      item.name.trim() &&
      item.slug.trim(),
  );
  const admissionCta = (menus?.header ?? []).find(
    (item) =>
      item.location === "HEADER" &&
      item.type === "ADMISSIONS" &&
      item.isActive &&
      item.name.trim() &&
      item.slug.trim(),
  );
  const topHeaderItems = (menus?.topHeader ?? []).filter(
    (item) =>
      item.location === "TOP_HEADER" &&
      item.isActive &&
      item.name.trim() &&
      item.slug.trim(),
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const focusTimeout = window.setTimeout(
      () => mobileMenuCloseRef.current?.focus(),
      0,
    );
    return () => window.clearTimeout(focusTimeout);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const overlay = mobileMenuOverlayRef.current;
    const panel = mobileMenuPanelRef.current;
    const trigger = mobileMenuTriggerRef.current;
    const getFocusableElements = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          ).filter((element) => element.getClientRects().length > 0)
        : [];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const currentFocusableElements = getFocusableElements();
      if (currentFocusableElements.length === 0) return;
      const firstElement = currentFocusableElements[0];
      const lastElement =
        currentFocusableElements[currentFocusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (overlay?.contains(document.activeElement)) trigger?.focus();
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const ctaDestination = admissionCta
    ? resolveNavbarHref(admissionCta.slug)
    : null;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-[#182a8b]/10 transition-all duration-300 ${
          isScrolled ? "bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-17.5">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/pciu-logo.png"
                alt="Port City International University Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <div className="hidden md:block">
                <div className="font-extrabold text-lg text-[#182a8b] leading-tight">
                  Port City International
                </div>
                <div className="text-xs font-bold text-[#182a8b]/85 tracking-wide">
                  University
                </div>
              </div>
            </Link>

            <nav
              className="hidden xl:flex items-center h-full"
              aria-label="Main navigation"
            >
              {headerItems.length === 0 ? (
                <span role="status" className="px-4 text-sm text-[#182a8b]/70">
                  Navigation links are currently unavailable.
                </span>
              ) : (
                headerItems.map((item) =>
                  activeChildren(item).length > 0 ? (
                    <DesktopDropdownNavItem key={item.id} item={item} />
                  ) : (
                    <DesktopNavLink key={item.id} item={item} />
                  ),
                )
              )}
            </nav>

            <div className="flex items-center gap-3">
              {admissionCta && ctaDestination ? (
                ctaDestination.external ? (
                  <Button
                    variant="accent"
                    nativeButton={false}
                    render={
                      <a
                        href={ctaDestination.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    className="hidden md:flex font-bold"
                  >
                    {admissionCta.name}
                  </Button>
                ) : (
                  <Button
                    variant="accent"
                    nativeButton={false}
                    render={<Link href={ctaDestination.href} />}
                    className="hidden md:flex font-bold"
                  >
                    {admissionCta.name}
                  </Button>
                )
              ) : null}
              <button
                type="button"
                ref={mobileMenuTriggerRef}
                className="xl:hidden rounded-sm p-2 text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182a8b]"
                aria-label={`${isMobileMenuOpen ? "Close" : "Open"} navigation menu`}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        ref={mobileMenuOverlayRef}
        className={`fixed inset-0 z-60 xl:hidden transition-[visibility] duration-300 ${
          isMobileMenuOpen ? "visible" : "invisible pointer-events-none"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <button
          type="button"
          tabIndex={isMobileMenuOpen ? 0 : -1}
          aria-label="Close navigation menu"
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f5b71d] ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMobileMenu}
        />
        <aside
          ref={mobileMenuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`absolute right-0 top-0 h-full w-80 max-w-full bg-card overflow-y-auto p-6 shadow-xl transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Image
                src="/images/pciu-logo.png"
                alt="PCIU Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="text-[#182a8b] font-heading font-bold">
                PCIU
              </span>
            </div>
            <button
              type="button"
              ref={mobileMenuCloseRef}
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="rounded-sm p-1 text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182a8b]"
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {headerItems.length === 0 ? (
                <li
                  role="status"
                  className="px-2 py-3 text-sm text-[#182a8b]/70"
                >
                  Navigation links are currently unavailable.
                </li>
              ) : (
                headerItems.map((item) => (
                  <MobileMenuItem
                    key={item.id}
                    item={item}
                    onNavigate={closeMobileMenu}
                  />
                ))
              )}
            </ul>

            {admissionCta && ctaDestination ? (
              ctaDestination.external ? (
                <Button
                  variant="accent"
                  nativeButton={false}
                  render={
                    <a
                      href={ctaDestination.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="w-full mt-4 mb-4 font-bold"
                  onClick={closeMobileMenu}
                >
                  {admissionCta.name}
                </Button>
              ) : (
                <Button
                  variant="accent"
                  nativeButton={false}
                  render={<Link href={ctaDestination.href} />}
                  className="w-full mt-4 mb-4 font-bold"
                  onClick={closeMobileMenu}
                >
                  {admissionCta.name}
                </Button>
              )
            ) : null}

            <div className="mt-4 flex flex-col gap-4 border-t border-[#182a8b]/10 pt-4">
              {topHeaderItems.map((item) => (
                <MenuLink
                  key={item.id}
                  item={item}
                  className="rounded-md px-2 py-1.5 font-semibold text-[#182a8b] transition-colors hover:bg-[#d1d4e4]"
                  onClick={closeMobileMenu}
                />
              ))}
              <div className="px-2">
                {session ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      href={
                        session.role === "admin" ? "/admin" : "/faculty-portal"
                      }
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 font-medium text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b]"
                      onClick={closeMobileMenu}
                    >
                      <LayoutDashboard className="w-5 h-5" />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={async () => {
                        await logoutAction();
                        clearNavSession();
                        closeMobileMenu();
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left font-medium text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b]"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/signin"
                    className="flex items-center gap-2 rounded-md px-2 py-1.5 font-medium text-[#182a8b] transition-colors hover:bg-[#d1d4e4] hover:text-[#182a8b]"
                    onClick={closeMobileMenu}
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admin Login</span>
                  </Link>
                )}
              </div>
              <SocialLinks
                links={socialLinks}
                className="flex items-center gap-6 px-2 mt-2 pb-6"
              />
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
