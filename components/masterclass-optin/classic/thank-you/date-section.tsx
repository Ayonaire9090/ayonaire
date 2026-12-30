"use client";

import { cn } from "@/lib/utils";
import { LogoSlabs } from "../../shared/icons";
import { RichText } from "../../shared/rich-text";
import { formatLongDate, googleCalendarUrl, parseStart } from "../../shared/thank-you/calendar";
import type { ThankYouEvent } from "../../shared/thank-you/types";
import { useCountdown } from "../../shared/thank-you/use-countdown";
import { TBA } from "../../shared/types";
import { h2, hand, reveal } from "../styles";
import { ClassicCta } from "./cta";

type DateSectionProps = { lead: string; event: ThankYouEvent; whatsappUrl: string };

export function DateSection({ lead, event, whatsappUrl }: DateSectionProps) {
  const start = parseStart(event.startsAt);
  const countdown = useCountdown(start);
  const facts = [
    { label: "date", value: start ? formatLongDate(start) : TBA },
    { label: "time", value: "7 PM WAT" },
    { label: "venue", value: "Live on YouTube" },
    { label: "admission", value: "Completely Free" },
  ];
  const units = countdown
    ? [
        { value: countdown.days, label: "DAYS" },
        { value: countdown.hours, label: "HOURS" },
        { value: countdown.mins, label: "MINS" },
        { value: countdown.secs, label: "SECS" },
      ]
    : ["DAYS", "HOURS", "MINS", "SECS"].map((label) => ({ value: "00", label }));

  return (
    <section id="date" className="relative isolate overflow-x-clip pb-[clamp(90px,10vw,120px)] pt-[clamp(100px,11vw,140px)] text-center">
      <LogoSlabs className="pointer-events-none absolute right-[clamp(-180px,-8vw,-60px)] top-[clamp(80px,10vw,160px)] -z-10 h-auto w-[clamp(300px,40vw,620px)] rotate-[-6deg] opacity-[.07] max-[700px]:right-[-120px] max-[700px]:w-[300px] [&_path]:fill-[#F46720]" />
      <div className="mx-auto max-w-[1000px] px-6">
        <p data-reveal className={cn(reveal, hand, "mx-auto mb-5")}>mark your calendar…</p>
        <h2 data-reveal className={cn(reveal, h2, "text-[clamp(44px,5.4vw,70px)] leading-[1.1]")}>
          <RichText text="Save the ==Date!==" />
        </h2>
        <p data-reveal className={cn(reveal, "mx-auto mt-7 max-w-[680px] text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.9]")}>
          <RichText text={lead} />
        </p>

        <ul data-reveal className={cn(reveal, "mx-auto mt-[52px] grid max-w-[900px] list-none grid-cols-4 gap-[18px] p-0 max-[760px]:grid-cols-2")}>
          {facts.map((fact) => (
            <li key={fact.label} className="rotate-[-1.8deg] rounded-2xl border border-[var(--mc-border)] bg-white px-4 py-5 even:rotate-[1.6deg]">
              <small className="mb-2 block font-[family-name:var(--font-salt)] text-[13px] lowercase leading-[1.3] text-[var(--mc-orange-dark)]">{fact.label}</small>
              <b className="font-[family-name:var(--font-melodrama)] text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.25] text-[var(--mc-heading)]">{fact.value}</b>
            </li>
          ))}
        </ul>

        {start && (
          <div data-reveal className={cn(reveal, "mx-auto mt-[clamp(48px,6vw,60px)] flex justify-center gap-[clamp(10px,2vw,22px)]")} aria-live="off">
            {units.map((unit) => (
              <div key={unit.label} className="grid min-w-[clamp(70px,9vw,104px)] justify-items-center rounded-2xl bg-[var(--mc-ink)] px-2 pb-3 pt-4 text-white">
                <b className="font-[family-name:var(--font-melodrama)] text-[clamp(36px,4.4vw,54px)] font-medium leading-none tabular-nums">{unit.value}</b>
                <span className="mt-2.5 text-xs font-semibold leading-none tracking-[.04em] text-[#D9BBA6]">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
        <p data-reveal className={cn(reveal, "mt-4 text-[15px] font-medium leading-normal text-[var(--mc-muted)]")}>
          {!start
            ? "The date will be shared in the WhatsApp community."
            : countdown?.finished
              ? "We’re live now. Join the community for the link!"
              : "until we go live"}
        </p>
        {start && !countdown?.finished && (
          <a
            data-reveal
            href={googleCalendarUrl(event.calendarTitle, start, event.hours, event.calendarDetails)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              reveal,
              "mt-[22px] inline-flex items-center gap-2 text-[15px] font-bold leading-normal text-[var(--mc-orange-dark)] underline decoration-[1.5px] underline-offset-[5px] hover:text-[var(--mc-ink)]",
            )}
          >
            + Add it to Google Calendar
          </a>
        )}

        <p data-reveal className={cn(reveal, "mx-auto mt-[clamp(48px,6vw,60px)] max-w-[600px] text-[clamp(17px,1.6vw,20px)] font-medium leading-[1.85]")}>
          If you haven’t joined the WhatsApp community yet, <strong className="font-extrabold">now is the time to do so.</strong>
        </p>
        <div data-reveal className={reveal}>
          <ClassicCta href={whatsappUrl} foldColor="#FCF1E8" wrapperClassName="mt-9">
            Join the masterclass community
          </ClassicCta>
        </div>
      </div>
    </section>
  );
}
