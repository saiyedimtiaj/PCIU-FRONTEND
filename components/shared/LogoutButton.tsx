"use client";

import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { clearNavSession } from "./use-nav-session";

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
      clearNavSession();
      router.refresh();
    });
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isPending}
      className="flex items-center gap-1 rounded-sm font-medium transition-colors hover:text-[#f5b71d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b71d] cursor-pointer disabled:opacity-50"
    >
      <LogOut className="w-4 h-4" />
      <span>{isPending ? "Logging out..." : "Logout"}</span>
    </button>
  );
}
