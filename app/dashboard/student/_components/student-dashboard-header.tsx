"use client";
import { dashboardData } from "@/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter, usePathname } from "next/navigation";
import {
  Bell,
  MessageSquare,
  BookOpen,
  Video,
  Briefcase,
  LayoutTemplate,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AppLogo } from "@/components/app-logo";
import { useAuthStore } from "@/store/auth.store";
import { DashboardUserDropDown } from "@/components/dashboard/dashboard-user-dropdown";
import { useGetRooms } from "@/hooks/api/use-rooms";
import { useNotificationInbox } from "@/components/dashboard/notification-inbox";

const headerNav = [
  { title: "Feed", url: "/dashboard/student/feed", icon: LayoutTemplate },
  { title: "Workshop", url: "/dashboard/student/workshop", icon: Video },
  {
    title: "Job Fair Sessions",
    url: "/dashboard/student/job-sessions",
    icon: Briefcase,
  },
  { title: "Courses", url: "/dashboard/student/courses", icon: BookOpen },
  {
    title: "Messages",
    url: "/dashboard/student/messages",
    icon: MessageSquare,
  },
];

export const StudentDashboardHeader = ({
  className,
  showLogo,
}: {
  className?: string;
  showLogo?: boolean;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuthStore();
  const rooms = useGetRooms();
  const unreadNotifications = useNotificationInbox().data?.data?.unreadCount ?? 0;
  const unreadMessages = (rooms.data?.data ?? []).reduce((total, room) => total + (room.unreadCount ?? 0), 0);

  const isActive = (url: string) => {
    return pathname.startsWith(url);
  };

  return (
    <header
      className={cn(
        "hidden md:flex w-full shrink-0 flex-row items-center justify-between gap-2 overflow-hidden border-b border-gray-200 py-2 pb-1 px-2 lg:gap-4 lg:px-3",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center justify-center gap-3 overflow-x-auto px-1 [scrollbar-width:none] lg:gap-6 xl:gap-10 [&::-webkit-scrollbar]:hidden">
        {showLogo && <AppLogo />}
        {headerNav.map((item) => {
          const active = isActive(item.url);
          return (
            <Link
              key={item.title}
              href={item.url}
              className={cn(
                "flex min-w-[48px] shrink-0 flex-col items-center justify-center gap-1.5 transition-colors",
                active
                  ? "text-primary border-b-2 border-b-primary"
                  : "text-gray-500 hover:text-gray-900",
              )}
            >
              <span className="relative"><item.icon className="h-5 w-5" strokeWidth={active ? 2 : 1.5} />{item.title === "Messages" && unreadMessages > 0 && <span aria-label={`${unreadMessages} unread messages`} className="absolute -right-2 -top-2 rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{unreadMessages > 99 ? "99+" : unreadMessages}</span>}</span>
              <span
                className={cn(
                  "text-xs leading-tight whitespace-nowrap",
                  active && "font-medium",
                )}
              >
                {item.title}
              </span>
            </Link>
          );
        })}


      </div>

      <div className="flex shrink-0 items-center gap-3 lg:gap-4">
        <button onClick={() => router.push("/dashboard/student/notifications")} aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} unread` : ""}`} className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white hover:bg-white/80 transition-colors">
          <Bell className="h-5 w-5 text-black" fill="currentColor" />
          {unreadNotifications > 0 && <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E33B44] px-1 text-[10px] font-bold text-white border-2 border-[#F8F9FA]">{unreadNotifications > 99 ? "99+" : unreadNotifications}</span>}
        </button>

        <DashboardUserDropDown>
          <Avatar className="h-12 w-12 border-2 border-transparent cursor-pointer hover:opacity-80 transition-opacity">
            <AvatarImage
              src={user?.profile?.url}
              alt={user?.name || dashboardData.user.name}
              className="object-cover"
            />
            <AvatarFallback>{user?.name ? user.name.slice(0, 2).toUpperCase() : "AY"}</AvatarFallback>
          </Avatar>
        </DashboardUserDropDown>
      </div>
    </header>
  );
};
