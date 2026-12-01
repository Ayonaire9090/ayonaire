"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useChatFeatures } from "@/hooks/api/use-chat-features";
import { CalendarDays, FileText, Hash, MoreHorizontal, PanelRight, Pin, Search, Star, X } from "lucide-react";
import { toast } from "sonner";
import type { RoomRecord } from "@/lib/api/endpoints/rooms";

export function StudentGroupMessagesHeader({ messageImage, messageHeadingTitle = "Conversation", type = "group", room, onToggleDetails, detailsOpen, search, onSearchChange, onOpenFiles, onOpenPins, onOpenEvents }: {
  messageImage?: string; messageHeadingTitle?: string; messageHeadingDescription?: string; type?: "group" | "individual"; online?: boolean; lastSeen?: string; room?: RoomRecord; onToggleDetails?: () => void; detailsOpen?: boolean; search?: string; onSearchChange?: (value: string) => void; onOpenFiles?: () => void; onOpenPins?: () => void; onOpenEvents?: () => void;
}) {
  const { preference } = useChatFeatures(room?.id ?? "");
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-card px-3 py-2 sm:flex-nowrap sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        {type === "group" ? (
          <Hash className="size-4 shrink-0 text-muted-foreground" />
        ) : (
          <Avatar className="size-7 shrink-0">
            <AvatarImage src={messageImage} />
            <AvatarFallback className="bg-muted text-[10px]">
              {messageHeadingTitle.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-[15px] font-semibold text-foreground">
            {messageHeadingTitle}
          </h1>
          <p className="truncate text-xs text-muted-foreground">
            {type === "group"
              ? `${room?.participants.length ?? 0} participants`
              : "Private conversation"}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {onSearchChange && (
          <label className="hidden items-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 sm:flex">
            <Search className="size-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              aria-label="Search messages"
              placeholder="Search messages"
              className="min-w-0 flex-1 bg-transparent py-2 text-xs outline-none placeholder:text-muted-foreground sm:w-32 sm:flex-none lg:w-44"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X className="size-3.5 text-muted-foreground" />
              </button>
            )}
          </label>
        )}
        {onSearchChange && <button type="button" aria-label={searchOpen ? "Close search" : "Search messages"} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) onSearchChange(""); }} className="grid size-8 place-items-center rounded-lg border border-border/70 text-muted-foreground hover:bg-muted sm:hidden"><Search className="size-4" /></button>}
        {room && (
          <button
            type="button"
            aria-label={
              room.pinned
                ? "Remove conversation from favorites"
                : "Add conversation to favorites"
            }
            aria-pressed={!!room.pinned}
            disabled={preference.isPending}
            onClick={() =>
              preference.mutate(
                { name: "pinned", enabled: !room.pinned },
                { onError: () => toast.error("Could not update favorites") },
              )
            }
            className="grid size-8 place-items-center rounded-lg border border-border/70 text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-50"
          >
            <Star
              className={
                room.pinned
                  ? "size-4 fill-primary/30 text-primary"
                  : "size-4"
              }
            />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleDetails}
          aria-label={
            detailsOpen ? "Close conversation details" : "Open conversation details"
          }
          aria-expanded={detailsOpen}
          className="grid size-8 place-items-center rounded-lg border border-border/70 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <PanelRight className="size-4" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Conversation options"
              className="grid size-8 place-items-center rounded-lg border border-border/70 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <MoreHorizontal className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {onOpenFiles && (
              <DropdownMenuItem onClick={onOpenFiles}>
                <FileText className="mr-2 size-4" />
                Shared files
              </DropdownMenuItem>
            )}
            {onOpenPins && (
              <DropdownMenuItem onClick={onOpenPins}>
                <Pin className="mr-2 size-4" />
                Pinned messages
              </DropdownMenuItem>
            )}
            {onOpenEvents && (
              <DropdownMenuItem onClick={onOpenEvents}>
                <CalendarDays className="mr-2 size-4" />
                Events
              </DropdownMenuItem>
            )}
            {onToggleDetails && (
              <DropdownMenuItem onClick={onToggleDetails}>
                <PanelRight className="mr-2 size-4" />
                {detailsOpen ? "Close details" : "Open details"}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {searchOpen && onSearchChange && <label className="flex w-full items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 sm:hidden"><Search className="size-4 shrink-0 text-muted-foreground" /><input value={search} onChange={event => onSearchChange(event.target.value)} aria-label="Search messages" placeholder="Search messages" className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none" /><button type="button" aria-label="Close search" onClick={() => { onSearchChange(""); setSearchOpen(false); }}><X className="size-4 text-muted-foreground" /></button></label>}
    </header>
  );
}
