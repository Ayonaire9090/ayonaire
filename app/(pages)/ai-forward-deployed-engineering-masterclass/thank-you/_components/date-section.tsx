"use client";

import type { CSSProperties } from "react";
import { formatLongDate, googleCalendarUrl, parseStart } from "@/components/masterclass-optin/shared/thank-you/calendar";
import { ChatBubbleIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import type { ThankYouEvent } from "@/components/masterclass-optin/shared/thank-you/types";
import { useCountdown } from "@/components/masterclass-optin/shared/thank-you/use-countdown";
import { TBA } from "@/components/masterclass-optin/shared/types";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";
import { TicketBarcode } from "./icons";

/** Ticket notches: a half-circle bitten out of the top and bottom edge where the stub starts. */
const notch =
  "radial-gradient(circle var(--r) at calc(100% - var(--stub)) 0,#0000 97%,#000) top/100% 51% no-repeat, radial-gradient(circle var(--r) at calc(100% - var(--stub)) 100%,#0000 97%,#000) bottom/100% 51% no-repeat";

type DateSectionProps = { event: ThankYouEvent; whatsappUrl: string };

export function DateSection({ event, whatsappUrl }: DateSectionProps) {
  const start = parseStart(event.startsAt);
  const countdown = useCountdown(start);
  const live = Boolean(countdown && !countdown.finished);

  const facts = [
    { label: "Date", value: start ? formatLongDate(start) : TBA, wide: true, big: true },
    { label: "Time", value: "7 PM WAT" },
    { label: "Venue", value: "Live on YouTube" },
    { label: "Admission", value: "Completely Free", wide: true },
  ];

  return (
    <section id="date" className="relative bg-[var(--sp-rust)] px-6 pb-[clamp(92px,10vw,140px)] pt-[clamp(56px,6vw,90px)] text-white">
      <div className="mx-auto max-w-[1140px]">
        <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(40px,6vw,84px)] max-[860px]:grid-cols-1 max-[860px]:text-center">
          <div>
            <h2 className="whitespace-nowrap font-[family-name:var(--font-melodrama)] text-[clamp(50px,5.6vw,82px)] font-medium leading-[1.05] max-[700px]:text-[min(13.5vw,72px)]">
              Save the Date!
            </h2>
            <p className="mt-[26px] max-w-[38ch] text-[clamp(17px,1.4vw,19px)] max-[860px]:mx-auto max-[700px]:max-w-[26ch]">
              Get ready to discover <b>what AI Forward Deployed Engineers actually do</b>, why companies need them, the{" "}
              <b>skills and enterprise AI projects you should be building</b>, and how to position yourself for{" "}
              <b>international AIFDE opportunities in 2027</b>.
            </p>
            {live && countdown && (
              <div className="mt-[34px] flex gap-[26px] max-[860px]:justify-center">
                {[
                  [countdown.days, "days"],
                  [countdown.hours, "hours"],
                  [countdown.mins, "mins"],
                  [countdown.secs, "secs"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <b className="block font-[family-name:var(--font-melodrama)] text-[clamp(36px,4vw,56px)] font-medium leading-none tabular-nums">{value}</b>
                    <span className="text-[15px]">{label}</span>
                  </div>
                ))}
              </div>
            )}
            {live && start && (
              <a
                href={googleCalendarUrl(event.calendarTitle, start, event.hours, event.calendarDetails)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[22px] inline-flex min-h-11 items-center font-bold text-white underline underline-offset-[5px]"
              >
                Add it to Google Calendar
              </a>
            )}
          </div>

          <div
            style={{ mask: notch, WebkitMask: notch } as CSSProperties}
            className="relative grid rotate-2 grid-cols-[minmax(0,1fr)_var(--stub)] rounded-[22px] bg-[#FFF7F0] text-left text-[var(--sp-ink)] shadow-[0_44px_60px_-36px_rgba(40,10,0,.8)] [--r:15px] [--stub:92px] max-[860px]:rotate-[1.2deg] max-[700px]:[--r:12px] max-[700px]:[--stub:58px]"
          >
            <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-7 p-[clamp(28px,3.4vw,46px)] max-[700px]:gap-x-3.5 max-[700px]:gap-y-6 max-[700px]:px-5 max-[700px]:py-7">
              {facts.map((fact) => (
                <div key={fact.label} className={fact.wide ? "col-span-full" : undefined}>
                  <dt className="font-[family-name:var(--font-salt)] text-sm leading-[1.5] text-[var(--sp-rust)]">{fact.label}</dt>
                  <dd
                    className={
                      fact.big
                        ? "m-0 mt-1 font-[family-name:var(--font-melodrama)] text-[clamp(29px,3vw,42px)] font-medium leading-[1.25] text-[var(--sp-heading)]"
                        : "m-0 mt-1 font-[family-name:var(--font-melodrama)] text-[clamp(22px,2vw,27px)] font-medium leading-[1.25] text-[var(--sp-heading)] max-[700px]:text-xl"
                    }
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid place-items-center border-l-2 border-dashed border-[#D9A583]">
              <TicketBarcode className="h-[min(200px,70%)] w-auto max-[700px]:h-[150px]" />
            </div>
          </div>
        </div>

        <p className="mx-auto mt-[clamp(60px,7vw,92px)] max-w-[42ch] text-center text-[clamp(18px,1.6vw,21px)] max-[700px]:max-w-[26ch]">
          If you haven’t joined the WhatsApp community yet, <b>now is the time to do so.</b>
        </p>
        <SpotlightCta
          href={whatsappUrl}
          foldColor="#B8450F"
          foldShade="#E9B48F"
          light
          icon={<ChatBubbleIcon className="size-[26px] flex-none" />}
          wrapperClassName="mt-[34px]"
          noticeClassName="text-white"
        >
          <b>Join the Masterclass Community</b>
        </SpotlightCta>
      </div>
    </section>
  );
}
