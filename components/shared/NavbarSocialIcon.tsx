import { Link2 } from "lucide-react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPinterestP,
  FaSnapchat,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import type { IconType } from "react-icons";

const SOCIAL_ICONS: Record<string, IconType> = {
  facebook: FaFacebook,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  twitter: FaXTwitter,
  x: FaXTwitter,
  github: FaGithub,
  whatsapp: FaWhatsapp,
  telegram: FaTelegram,
  pinterest: FaPinterestP,
  snapchat: FaSnapchat,
  discord: FaDiscord,
};

export default function NavbarSocialIcon({
  platform,
  className,
}: {
  platform: string;
  className?: string;
}) {
  const key = platform.toLowerCase().replace(/[^a-z0-9]/g, "");
  const match = Object.keys(SOCIAL_ICONS).find((name) =>
    name === "x" ? key === "x" : key.includes(name),
  );
  const Icon = match ? SOCIAL_ICONS[match] : undefined;

  return Icon ? (
    <Icon className={className} aria-hidden="true" />
  ) : (
    <Link2 className={className} aria-hidden="true" />
  );
}
