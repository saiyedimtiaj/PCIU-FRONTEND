import type { Metadata } from "next";
import { Building2, FileText, ListFilter, Megaphone } from "lucide-react";
import DirectoryHero, {
  type DirectoryHeroStat,
} from "@/components/shared/DirectoryHero";
import NoticesBoard from "./_ui/NoticesBoard";
import { getPublicNotices } from "@/lib/api/notices";
import { resolveUploadUrl } from "@/lib/upload-url";
import type { NoticeApiRecord, NoticesPageContent } from "@/types/notices";

const title = "Notice Board";

function formatDateLabel(value: string | null | undefined): string {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function inferCategory(value: string | null | undefined): string {
  const normalized = (value ?? "").trim();
  return normalized || "General";
}

function buildNoticeRecord(
  item: NoticeApiRecord,
): NoticesPageContent["notices"][number] {
  const department = item.department ?? null;
  const departmentName = department?.name ?? "";
  const departmentShortName = department?.shortName ?? departmentName;
  const noticeDate = item.noticeDate ?? item.createdAt ?? null;

  const normalizedPdfUrl = resolveUploadUrl(item.pdfUrl ?? null);

  return {
    id: item.id,
    title: item.title ?? "Untitled notice",
    category: inferCategory(item.category),
    departmentName: departmentName || "General",
    departmentShortName: departmentShortName || "General",
    date: noticeDate ?? "",
    dateLabel: formatDateLabel(noticeDate),
    fileUrl: normalizedPdfUrl || "#",
    pdfUrl: normalizedPdfUrl || null,
    isNew: Boolean(item.isHome),
    fileSize: "PDF",
    badgeLabel: item.badgeLabel ?? null,
    badgeColor: item.badgeColor ?? null,
    noticeDate: item.noticeDate ?? null,
    createdAt: item.createdAt ?? null,
  };
}

export const metadata: Metadata = {
  title: `${title} | Port City International University`,
  description:
    "Stay updated with the latest announcements, circulars, and important notifications from Port City International University.",
};

export default async function NoticesPage() {
  const notices = await getPublicNotices();
  const content: NoticesPageContent = {
    categories: [
      "All",
      "Academic",
      "Admission",
      "Examination",
      "Administrative",
      "Event",
      "Scholarship",
      "General",
    ],
    notices: notices.map(buildNoticeRecord),
  };
  const categories = new Set(
    content.notices.map((notice) => notice.category.trim().toLowerCase()),
  ).size;
  const departments = new Set(
    content.notices.map((notice) =>
      (notice.departmentShortName || notice.departmentName)
        .trim()
        .toLowerCase(),
    ),
  ).size;
  const stats: DirectoryHeroStat[] = [
    {
      icon: FileText,
      label: "Total notices",
      value: notices.length,
      featured: true,
    },
    { icon: ListFilter, label: "Categories", value: categories },
    { icon: Building2, label: "Departments", value: departments },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DirectoryHero
        breadcrumb={title}
        eyebrow="Official announcements"
        eyebrowIcon={Megaphone}
        title="University"
        highlight="Notices"
        description="Stay updated with the latest university announcements, academic notices, events, examination schedules, and important information."
        stats={stats}
      />
      <main className="relative z-10 container mx-auto -mt-12 px-4 pb-8 md:-mt-14 md:px-8 md:pb-12">
        <NoticesBoard content={content} />
      </main>
    </div>
  );
}
