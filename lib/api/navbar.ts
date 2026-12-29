import { cache } from "react";
import { getHomeMenus } from "@/lib/api/menus";
import { publicFetch } from "@/lib/server-fetch";
import type { HomeMenus } from "@/types/menu";

export interface NavbarSocialSetting {
  key: string;
  value: string;
  status: boolean;
}

interface SocialSettingsResponse {
  success: true;
  data: unknown[];
}

const isSocialSettingsResponse = (
  value: unknown,
): value is SocialSettingsResponse =>
  typeof value === "object" &&
  value !== null &&
  "success" in value &&
  value.success === true &&
  "data" in value &&
  Array.isArray(value.data);

const isNavbarSocialSetting = (
  value: unknown,
): value is NavbarSocialSetting =>
  typeof value === "object" &&
  value !== null &&
  "key" in value &&
  typeof value.key === "string" &&
  "value" in value &&
  typeof value.value === "string" &&
  "status" in value &&
  typeof value.status === "boolean";

const getSocialSettings = cache(async (): Promise<NavbarSocialSetting[]> => {
  try {
    const response = await publicFetch.get(
      "/home/settings/page/PCIU_Social",
      { next: { revalidate: 300 } },
    );

    if (!response.ok) {
      console.error(`Navbar social settings request failed: ${response.status}`);
      return [];
    }

    const payload: unknown = await response.json();
    if (!isSocialSettingsResponse(payload)) {
      console.error("Navbar social settings response was invalid");
      return [];
    }

    const settings = payload.data.filter(isNavbarSocialSetting);
    if (settings.length !== payload.data.length) {
      console.error("Navbar social settings contained invalid items");
    }

    return settings.filter(
      (setting) => setting.status === true && setting.value.trim().length > 0,
    );
  } catch (error) {
    console.error("Error fetching navbar social settings:", error);
    return [];
  }
});

export const getNavbarData = cache(
  async (): Promise<{
    menus: HomeMenus | null;
    socialLinks: NavbarSocialSetting[];
  }> => {
    const [menus, socialLinks] = await Promise.all([
      getHomeMenus(),
      getSocialSettings(),
    ]);
    return { menus, socialLinks };
  },
);
