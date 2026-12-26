import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Tiny markup for page copy kept in content files:
 *   **bold**        -> <strong>
 *   ==highlight==   -> orange highlight behind the words
 *   __underline__   -> underlined emphasis
 *   [d]             -> line break on desktop only (≥701px)
 *   [m]             -> line break on mobile only (≤700px)
 * Breaks let big headings sit on a fixed number of lines per screen size.
 */
type RichTextProps = {
  text: string;
  strongClassName?: string;
  highlightClassName?: string;
};

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|__[^_]+__|\[d\]|\[m\])/g;

export function RichText({ text, strongClassName, highlightClassName }: RichTextProps) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part === "[d]") return <br key={i} className="max-[700px]:hidden" />;
        if (part === "[m]") return <br key={i} className="hidden max-[700px]:inline" />;
        if (part.startsWith("**")) {
          return (
            <strong key={i} className={cn("font-extrabold", strongClassName)}>
              <RichText text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("==")) {
          return (
            <span
              key={i}
              className={cn(
                "rounded-[3px] bg-[rgba(244,103,32,.26)] px-[.08em] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]",
                highlightClassName,
              )}
            >
              <RichText text={part.slice(2, -2)} />
            </span>
          );
        }
        if (part.startsWith("__")) {
          return (
            <span key={i} className="font-bold underline decoration-[1.5px] underline-offset-[5px]">
              {part.slice(2, -2)}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
