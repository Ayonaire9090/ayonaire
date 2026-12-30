"use client";

import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { googleCalendarUrl, parseStart } from "@/components/masterclass-optin/shared/thank-you/calendar";
import { HandTickIcon, WhatsAppIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import type { ThankYouEvent } from "@/components/masterclass-optin/shared/thank-you/types";
import { useCountdown } from "@/components/masterclass-optin/shared/thank-you/use-countdown";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";

const lagos = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", ...o }).format(d);

type DateSectionProps = { event: ThankYouEvent; discover: string[]; whatsappUrl: string };

export function DateSection({ event, discover, whatsappUrl }: DateSectionProps) {
  const start = parseStart(event.startsAt);
  const countdown = useCountdown(start);
  const live = Boolean(countdown && !countdown.finished);

  return (
    <section id="date" className="relative bg-[var(--sp-rust)] px-6 pb-[clamp(92px,10vw,140px)] pt-[clamp(40px,4vw,60px)] text-white [&_p]:text-pretty">
      <div className="mx-auto max-w-[1140px]">
        <h2 className="whitespace-nowrap text-center font-[family-name:var(--font-melodrama)] text-[clamp(52px,7vw,100px)] font-medium leading-[1.1] max-[700px]:text-[min(12.5vw,80px)]">
          Save the Date!
        </h2>
        <div className="mt-[clamp(52px,6vw,76px)] grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-[clamp(44px,7vw,100px)] max-[860px]:grid-cols-1">
          <div
            className={cn(
              "relative rotate-[-2.5deg] rounded-[22px] bg-[#FFFDFB] text-[var(--sp-ink)] shadow-[0_44px_60px_-34px_#3A1202] max-[860px]:mx-auto max-[860px]:w-[min(440px,100%)]",
              "before:absolute before:left-[22%] before:top-[-22px] before:h-[52px] before:w-4 before:rounded-[9px] before:bg-[#FFC9A4] before:shadow-[0_0_0_5px_#331709] before:content-['']",
              "after:absolute after:right-[22%] after:top-[-22px] after:h-[52px] after:w-4 after:rounded-[9px] after:bg-[#FFC9A4] after:shadow-[0_0_0_5px_#331709] after:content-['']",
            )}
          >
            <div className="rounded-t-[22px] bg-[#331709] px-5 pb-5 pt-11 text-center font-[family-name:var(--font-melodrama)] text-[clamp(25px,2.5vw,34px)] font-medium leading-[1.2] text-white">
              {start ? `${lagos(start, { weekday: "long" })}, ${lagos(start, { month: "long", year: "numeric" })}` : "AI PM Masterclass"}
            </div>
            <div
              className={cn(
                "grid min-h-[clamp(180px,19vw,250px)] place-content-center p-6 text-center font-[family-name:var(--font-melodrama)] font-medium",
                start
                  ? "text-[clamp(130px,15vw,210px)] leading-none text-[var(--sp-rust)]"
                  : "text-[clamp(38px,4.2vw,58px)] leading-[1.12] text-[var(--sp-heading)]",
              )}
            >
              {start ? (
                lagos(start, { day: "numeric" })
              ) : (
                <span>
                  Date to be
                  <br />
                  announced
                </span>
              )}
            </div>
            <dl className="m-0 grid grid-cols-3 gap-3.5 border-t-[3px] border-dashed border-[#E9CDB8] px-[26px] pb-7 pt-6 max-[700px]:gap-2 max-[700px]:px-3.5 max-[700px]:pb-6 max-[700px]:pt-5 max-[700px]:text-center">
              {[
                ["Time", "7 PM WAT"],
                ["Venue", "Live on YouTube"],
                ["Admission", "Completely Free"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-[family-name:var(--font-salt)] text-[13px] leading-[1.6] text-[var(--sp-rust)]">{label}</dt>
                  <dd className="m-0 text-base font-extrabold leading-[1.4] max-[700px]:text-[15px]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="font-[family-name:var(--font-melodrama)] text-[clamp(27px,2.7vw,37px)] font-medium leading-[1.3] max-[700px]:text-center">
              Get ready to discover…
            </p>
            <ul className="list-none p-0">
              {discover.map((item) => (
                <li key={item} className="mt-[30px] grid grid-cols-[34px_minmax(0,1fr)] gap-[18px] text-lg leading-[1.75]">
                  <HandTickIcon className="mt-[3px] w-[34px] text-[#FFC9A4]" />
                  <span className="max-w-[38ch] text-pretty max-[700px]:max-w-[25ch]">
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {live && countdown && (
          <div className="mt-[clamp(52px,6vw,76px)] flex justify-center gap-[clamp(16px,4vw,52px)] text-center">
            {[
              [countdown.days, "days"],
              [countdown.hours, "hours"],
              [countdown.mins, "mins"],
              [countdown.secs, "secs"],
            ].map(([value, label]) => (
              <div key={label}>
                <b className="block font-[family-name:var(--font-melodrama)] text-[clamp(44px,6vw,84px)] font-medium leading-none tabular-nums">{value}</b>
                <span className="text-[15px] font-semibold">{label}</span>
              </div>
            ))}
          </div>
        )}
        {live && start && (
          <p className="mt-6 flex justify-center">
            <a
              href={googleCalendarUrl(event.calendarTitle, start, event.hours, event.calendarDetails)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-[9px] font-extrabold text-white underline underline-offset-[5px]"
            >
              Add it to Google Calendar
            </a>
          </p>
        )}

        <p className="mx-auto mt-[clamp(56px,6vw,80px)] max-w-[38ch] text-center text-[clamp(18px,1.6vw,21px)] max-[700px]:max-w-[24ch]">
          If you haven’t joined the WhatsApp community yet, <b>now is the time to do so.</b>
        </p>
        <SpotlightCta
          href={whatsappUrl}
          foldColor="#B8450F"
          light
          icon={<WhatsAppIcon className="size-[26px] flex-none" />}
          wrapperClassName="mt-[34px]"
          noticeClassName="text-white"
        >
          Join the Masterclass Community
        </SpotlightCta>
      </div>
    </section>
  );
}
