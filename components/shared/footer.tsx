import Image from "next/image";
import Link from "next/link";
import {
  cache,
  Suspense,
  type ComponentType,
  type ReactNode,
  type SVGProps,
} from "react";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/shared/social-icons";
import { getHomeMenus } from "@/lib/api/menus";
import { publicFetch } from "@/lib/server-fetch";
import type { MenuItem } from "@/types/menu";

interface FooterLink {
  name: string;
  href: string;
}

interface FooterSetting {
  key: string;
  value: string;
  status: boolean;
}

interface FooterSettingsResponse {
  success: true;
  data: unknown[];
}

interface FooterSettingsResult {
  settings: FooterSetting[];
  error: boolean;
}

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

const SOCIAL_ICONS: Record<string, SocialIcon> = {
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
};

const isFooterSetting = (value: unknown): value is FooterSetting =>
  typeof value === "object" &&
  value !== null &&
  "key" in value &&
  typeof value.key === "string" &&
  "value" in value &&
  typeof value.value === "string" &&
  "status" in value &&
  typeof value.status === "boolean";

const isFooterSettingsResponse = (
  value: unknown,
): value is FooterSettingsResponse =>
  typeof value === "object" &&
  value !== null &&
  "success" in value &&
  value.success === true &&
  "data" in value &&
  Array.isArray(value.data);

const getFooterSettings = cache(
  async (
    page: "PCIU_Social" | "Footer_contact",
  ): Promise<FooterSettingsResult> => {
    try {
      const response = await publicFetch.get(`/home/settings/page/${page}`, {
        next: { revalidate: 300 },
      });

      if (!response.ok) {
        console.error(
          `Footer ${page} settings request failed: ${response.status}`,
        );
        return { settings: [], error: true };
      }

      const payload: unknown = await response.json();
      if (!isFooterSettingsResponse(payload)) {
        console.error(
          `Footer ${page} settings response was unsuccessful or invalid`,
        );
        return { settings: [], error: true };
      }

      const settings = payload.data.filter(isFooterSetting);
      if (settings.length !== payload.data.length) {
        console.error(
          `Footer ${page} settings response contained invalid items`,
        );
        return { settings: [], error: true };
      }

      return {
        settings: settings.filter((setting) => setting.status === true),
        error: false,
      };
    } catch (error) {
      console.error(`Error fetching footer ${page} settings:`, error);
      return { settings: [], error: true };
    }
  },
);

const normalizeSettingKey = (key: string) =>
  key
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const getSettingValue = (settings: FooterSetting[], key: string) =>
  settings
    .find(
      (setting) =>
        normalizeSettingKey(setting.key) === normalizeSettingKey(key),
    )
    ?.value.trim();

const toTelHref = (phone: string) => {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return undefined;

  return `tel:${trimmed.startsWith("+") ? `+${digits}` : digits}`;
};

const isExternalHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

async function FooterSocialMedia() {
  const { settings, error } = await getFooterSettings("PCIU_Social");
  const links = settings.flatMap((setting) => {
    const Icon = SOCIAL_ICONS[normalizeSettingKey(setting.key)];
    const href = setting.value.trim();

    if (!Icon || !isExternalHttpUrl(href)) {
      console.error(`Footer social setting is invalid: ${setting.key}`);
      return [];
    }

    return [{ label: setting.key.trim(), href, Icon }];
  });

  return (
    <ul className="flex items-center gap-3" aria-label="Social media">
      {error ? (
        <li className="text-sm text-primary-foreground/70">
          Social media is temporarily unavailable.
        </li>
      ) : links.length > 0 ? (
        links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-highlight hover:text-[rgb(8,32,63)] hover:ring-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon className="h-4.5 w-4.5" aria-hidden />
            </a>
          </li>
        ))
      ) : (
        <li className="text-sm text-primary-foreground/70">
          Social media links are not available.
        </li>
      )}
    </ul>
  );
}

async function FooterContactInformation() {
  const { settings, error } = await getFooterSettings("Footer_contact");
  if (error) {
    return (
      <p className="text-sm text-primary-foreground/70">
        Contact information is temporarily unavailable.
      </p>
    );
  }

  const address = getSettingValue(settings, "location");
  const phone = getSettingValue(settings, "contact");
  const email = getSettingValue(settings, "gmail");
  const officeDays = getSettingValue(settings, "office_day");
  const officeTime = getSettingValue(settings, "Office Hours");
  const phoneHref = phone ? toTelHref(phone) : undefined;
  const hasContactDetails =
    address || phone || email || officeDays || officeTime;

  if (!hasContactDetails) {
    return (
      <p className="text-sm text-primary-foreground/70">
        Contact information is not available.
      </p>
    );
  }

  return (
    <>
      <ul className="space-y-4">
        {address && (
          <li className="flex items-start gap-3">
            <MapPin
              aria-hidden
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            />
            <span className="text-sm text-primary-foreground/70 sm:text-base">
              {address}
            </span>
          </li>
        )}
        {phone && (
          <li className="flex items-center gap-3">
            <Phone aria-hidden className="h-5 w-5 shrink-0 text-accent" />
            {phoneHref ? (
              <a href={phoneHref} className={contactLinkClass}>
                {phone}
              </a>
            ) : (
              <span className={contactLinkClass}>{phone}</span>
            )}
          </li>
        )}
        {email && (
          <li className="flex items-center gap-3">
            <Mail aria-hidden className="h-5 w-5 shrink-0 text-accent" />
            <a
              href={`mailto:${email}`}
              className={`${contactLinkClass} break-all`}
            >
              {email}
            </a>
          </li>
        )}
      </ul>
      {(officeDays || officeTime) && (
        <p className="mt-4 text-xs leading-relaxed text-primary-foreground/50 sm:text-sm">
          {officeDays ? `Office Hours: ${officeDays}` : "Office Hours"}
          {officeTime && (
            <>
              <br />
              {officeTime}
            </>
          )}
        </p>
      )}
    </>
  );
}

function FooterDataLoading({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className="text-sm text-primary-foreground/70"
    >
      {children}
    </p>
  );
}

// Shown only when /home/menus is unreachable, so the footer never renders
// with empty columns during a backend outage.
const FALLBACK_ACADEMICS: FooterLink[] = [
  { name: "Faculties", href: "/faculty" },
  { name: "Departments", href: "/department" },
  { name: "Programs", href: "/academics" },
  { name: "Research", href: "/research" },
];

const FALLBACK_ADMISSIONS: FooterLink[] = [
  { name: "Apply Now", href: "/admission" },
  { name: "Library", href: "/library" },
  { name: "Registrar Office", href: "/management" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms of Service", href: "#terms" },
  { label: "Accessibility", href: "#accessibility" },
];

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

const contactLinkClass = `${focusRing} text-sm text-primary-foreground/70 transition-colors hover:text-highlight focus-visible:text-highlight sm:text-base`;

const isExternal = (href: string) => /^(https?:)?\/\//i.test(href);

/** API slugs are usually "/notices", but tolerate a missing leading slash. */
const toHref = (slug: string) =>
  isExternal(slug) || slug.startsWith("/") || slug.startsWith("#")
    ? slug
    : `/${slug}`;

const toFooterLinks = (items: MenuItem[]): FooterLink[] =>
  items.map((item) => ({ name: item.name, href: toHref(item.slug) }));

function FooterNavLink({ name, href }: FooterLink) {
  const className = `${focusRing} group inline-flex items-center gap-2.5 py-0.5 text-sm text-primary-foreground/75 transition-all duration-200 hover:translate-x-1 hover:text-highlight focus-visible:translate-x-1 focus-visible:text-highlight sm:text-base`;

  const content = (
    <>
      <span
        aria-hidden
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 text-highlight ring-1 ring-white/10 transition-colors duration-200 group-hover:bg-highlight group-hover:text-[rgb(8,32,63)] group-hover:ring-highlight group-focus-visible:bg-highlight group-focus-visible:text-[rgb(8,32,63)]"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </span>
      <span className="relative">
        {name}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-highlight transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
      </span>
    </>
  );

  return isExternal(href) ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

/** Untitled by design — the label is for screen readers only. */
function FooterLinkColumn({
  label,
  links,
}: {
  label: string;
  links: FooterLink[];
}) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={label} className="group/col font-bold">
      {/* Decorative accent; mt-3 centres it on the "Contact Us" heading's line */}
      <div aria-hidden className="mt-3 mb-4 flex items-center gap-1.5">
        <span className="h-1 w-10 rounded-full bg-linear-to-r from-highlight to-highlight-hover shadow-[0_0_10px_rgba(245,183,29,0.45)] transition-all duration-500 group-hover/col:w-16" />
        <span className="h-1 w-3 rounded-full bg-highlight/50 transition-all duration-500 group-hover/col:w-2" />
        <span className="h-1 w-1.5 rounded-full bg-highlight/25" />
      </div>
      <ul className="space-y-3.5">
        {links.map((link) => (
          <li key={link.href + link.name}>
            <FooterNavLink {...link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default async function Footer() {
  const menus = await getHomeMenus();

  const academicsLinks = menus
    ? toFooterLinks(menus.footer_academics)
    : FALLBACK_ACADEMICS;
  const admissionLinks = menus
    ? toFooterLinks(menus.footer_admission)
    : FALLBACK_ADMISSIONS;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[rgb(8,32,63)] pt-14 pb-8 text-primary-foreground sm:pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container relative mx-auto px-4 sm:px-6 md:px-5">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* About */}
          <div>
            <Link
              href="/"
              className={`${focusRing} mb-6 inline-flex items-center gap-3`}
            >
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                <Image
                  src="/images/pciu-logo.png"
                  alt="PCIU Logo"
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </span>
              <span>
                <span className="block font-heading text-lg font-bold leading-tight">
                  Port City International
                </span>
                <span className="block text-xs text-primary-foreground/70">
                  University
                </span>
              </span>
            </Link>
            <address className="mb-6 text-sm not-italic leading-relaxed text-primary-foreground/70 sm:text-base">
              7-14 Nikunja Housing Society
              <br />
              Khulshi, Chattogram
            </address>
            <Suspense
              fallback={
                <ul
                  className="flex items-center gap-3"
                  aria-label="Social media"
                >
                  <li>
                    <FooterDataLoading>
                      Loading social media...
                    </FooterDataLoading>
                  </li>
                </ul>
              }
            >
              <FooterSocialMedia />
            </Suspense>
          </div>

          <FooterLinkColumn label="Academics" links={academicsLinks} />
          <FooterLinkColumn label="Admissions" links={admissionLinks} />

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-heading text-lg font-bold sm:mb-6">
              Contact Us
            </h3>
            <Suspense
              fallback={
                <FooterDataLoading>
                  Loading contact information...
                </FooterDataLoading>
              }
            >
              <FooterContactInformation />
            </Suspense>
          </div>
        </div>

        {/* Newsletter */}
        {/* <div className="mb-8 rounded-2xl border border-white/10 bg-[rgb(13,42,79)] px-5 py-6 sm:px-8 sm:py-7">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center lg:flex-row lg:justify-between lg:gap-10 lg:text-left">
            <div className="lg:max-w-md">
              <h3 className="font-heading text-xl font-bold">Stay Connected</h3>
              <p className="mt-2 text-sm text-primary-foreground/70 sm:text-base">
                Subscribe to our newsletter for the latest updates and
                announcements
              </p>
            </div>

            <div className="flex w-full max-w-md flex-col items-center gap-3 lg:w-auto lg:shrink-0 lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="h-11 flex-1 border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-accent sm:min-w-60"
                />
                <Button
                  variant="highlight"
                  size="cta"
                  className="px-8 text-[rgb(8,32,63)]"
                >
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-primary-foreground/50">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div> */}

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-primary-foreground/50 sm:pt-8 sm:text-sm md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Port City International University. All
            rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={`${focusRing} transition-colors hover:text-accent focus-visible:text-accent`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
