import Image from "next/image";
import { cn } from "@/lib/utils";
import { RichText } from "../shared/rich-text";
import { HostPlaceholderArt } from "./icons";
import { PlusToggle } from "./plus-toggle";
import { h2, section, wrap } from "./styles";
import type { SpotlightOptinContent } from "./types";

export function HostSection({ host }: { host: SpotlightOptinContent["host"] }) {
  const name = host.name || "[Instructor Name]";
  const paragraph = "mt-[18px] max-w-[46ch] text-pretty max-[700px]:mx-auto max-[700px]:max-w-[27ch]";

  return (
    <section id="host" className={cn(section, "pt-[clamp(50px,5vw,80px)]")}>
      <div className={wrap}>
        <p className="relative z-[1] text-center font-[family-name:var(--font-melodrama)] text-[clamp(76px,13vw,176px)] font-medium uppercase leading-[.8] text-[var(--sp-heading)]">
          Meet Me
        </p>
        <div className="-mt-[18px] grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-[clamp(36px,6vw,84px)] max-[800px]:grid-cols-1">
          <figure className="relative m-0 grid aspect-[4/5] items-end justify-items-center overflow-hidden bg-[linear-gradient(#FFC9A4,#E98A54)] max-[800px]:mx-auto max-[800px]:w-[min(420px,100%)]">
            {host.photo ? (
              <Image src={host.photo.src} alt={host.photo.alt} fill sizes="(max-width: 800px) 420px, 520px" className="object-cover" />
            ) : (
              <>
                <HostPlaceholderArt className="block w-[88%]" />
                <figcaption className="absolute inset-x-0 bottom-[22px] text-center text-[15px] font-bold text-white">Instructor photograph</figcaption>
              </>
            )}
          </figure>

          <div className="pt-[clamp(40px,7vw,96px)] max-[800px]:pt-0 max-[700px]:text-center">
            <h2 className={cn(h2, "text-[clamp(28px,3vw,40px)] leading-[1.2] max-[700px]:text-[min(7vw,36px)] max-[700px]:leading-[1.28]")}>
              <RichText text="Meet the Person[m] Who’ll Be[d] Taking You[m] Through[d] This Masterclass…" />
            </h2>
            <div className="my-7 text-[17px] leading-[1.6]">
              <b className="block font-[family-name:var(--font-melodrama)] text-[28px] font-medium leading-[1.3] text-[var(--sp-heading)]">{name}</b>
              <span>{host.title || "[Professional title]"}</span>
              <br />
              <span>{host.years || "[Years of industry experience]"}</span>
            </div>
            <p className={paragraph}>
              <RichText text={`Hey there! I’m **${name}**.`} />
            </p>
            {host.intro.map((p) => (
              <p key={p} className={paragraph}>
                <RichText text={p} />
              </p>
            ))}
            <details className="group">
              <summary className="mt-[26px] flex min-h-11 cursor-pointer list-none items-center gap-3.5 font-extrabold [&::-webkit-details-marker]:hidden max-[700px]:justify-center">
                <PlusToggle />
                {host.moreLabel}
              </summary>
              {host.more.map((p) => (
                <p key={p} className={paragraph}>
                  <RichText text={p} />
                </p>
              ))}
            </details>
            <p className={paragraph}>
              And yes, <strong className="font-extrabold">I’ll be answering your questions live.</strong>
            </p>
            <p className={paragraph}>I look forward to meeting you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
