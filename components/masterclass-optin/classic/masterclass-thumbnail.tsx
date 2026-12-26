"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlayIcon } from "../shared/icons";
import { useRegistration } from "../shared/registration-context";

type MasterclassThumbnailProps = {
  source: string;
  /** Image in /public. */
  src?: string;
  /** Artwork drawn in code (sized in cqw), used when there is no image. */
  art?: ReactNode;
  className?: string;
};

/** Tilted 16:9 masterclass thumbnail. The whole card is a button that opens the form. */
export function MasterclassThumbnail({ source, src, art, className }: MasterclassThumbnailProps) {
  const { open } = useRegistration();

  return (
    <button
      type="button"
      onClick={() => open(source)}
      aria-label="Open the registration form for the free masterclass"
      className={cn("group relative z-[3] mx-auto block w-full max-w-[1100px] cursor-pointer border-0 bg-transparent p-0 [perspective:1600px]", className)}
    >
      <span
        aria-hidden
        className="relative block aspect-video overflow-hidden rounded-3xl bg-[radial-gradient(60%_70%_at_78%_30%,#FF8A3D_0%,rgba(244,103,32,.55)_30%,transparent_62%),radial-gradient(70%_80%_at_10%_90%,#7A2E0C,transparent_70%),linear-gradient(160deg,#3A1A0C,#160E0A)] shadow-[0_50px_90px_-40px_rgba(0,0,0,.75)] transition-[transform,box-shadow] duration-500 [container-type:inline-size] [transform:rotateX(4deg)_rotateZ(-1.2deg)] group-hover:[transform:rotateX(2deg)_rotateZ(-.6deg)_scale(1.015)] group-focus-visible:[transform:rotateX(2deg)_rotateZ(-.6deg)_scale(1.015)] max-[600px]:rounded-2xl"
      >
        {src ? (
          <Image src={src} alt="" fill sizes="(max-width: 1100px) 100vw, 1100px" className="object-cover" />
        ) : art ? (
          art
        ) : (
          <span className="absolute inset-0 grid place-content-center justify-items-center gap-3 px-4 text-center text-[max(13px,1.7cqw)] font-bold leading-[1.3] text-white/80">
            <i className="grid size-[max(54px,9cqw)] place-items-center rounded-full border border-white/30 bg-white/15">
              <PlayIcon className="ml-[8%] w-[38%]" />
            </i>
            Masterclass image goes here
          </span>
        )}
      </span>
    </button>
  );
}
