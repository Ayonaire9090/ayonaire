import { AyonaireLogo, LogoSlabs } from "../../shared/icons";
import { RichText } from "../../shared/rich-text";
import { SlabEdge } from "../../spotlight/icons";
import { ClassicCta } from "./cta";

export function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="19" />
        <path d="M15.5 24.5l6 6L33 18" />
      </g>
    </svg>
  );
}

export function HeroSection({ note, whatsappUrl }: { note: string; whatsappUrl: string }) {
  return (
    <header
      id="top"
      className="relative isolate overflow-x-clip bg-[#24170F] bg-[image:radial-gradient(at_0%_0%,#C4501B_0%,#24170F_42%)] px-6 pb-[clamp(150px,16vw,220px)] pt-4 text-center text-white"
    >
      <LogoSlabs className="pointer-events-none absolute right-[clamp(-180px,-8vw,-60px)] top-[clamp(80px,10vw,160px)] -z-10 h-auto w-[clamp(300px,40vw,620px)] rotate-[-6deg] fill-[#F46720] opacity-[.12] max-[700px]:right-[-120px] max-[700px]:w-[300px] [&_path]:fill-[#F46720]" />
      <div className="flex justify-center">
        <AyonaireLogo className="block h-[clamp(38px,4.4vw,52px)] w-auto" />
      </div>

      <p className="mx-auto mb-[30px] mt-[clamp(64px,8vw,92px)] inline-flex items-center gap-3 font-[family-name:var(--font-salt)] text-base lowercase leading-[1.5] text-[#FFC39A]">
        <CheckCircle className="size-[34px] flex-none text-[#FF8A3D]" />
        registration successful!
      </p>
      <h1 className="mx-auto max-w-[900px] text-balance font-[family-name:var(--font-melodrama)] text-[clamp(46px,6.4vw,84px)] font-medium leading-[1.12]">
        <RichText text="You’re ==Almost Done!==" highlightClassName="bg-[rgba(244,103,32,.55)] text-white" />
      </h1>
      <p className="mx-auto mt-[30px] max-w-[760px] text-[clamp(20px,2vw,25px)] font-semibold leading-[1.55]">
        <RichText text="Now join the **WhatsApp community** to get your **masterclass access link** & important updates." />
      </p>
      <p className="mx-auto mt-[22px] max-w-[640px] text-[clamp(17px,1.5vw,19px)] font-medium leading-[1.85] text-[#F3DCCB]">
        <RichText text={note} strongClassName="text-white" />
      </p>

      <ol
        aria-label="Your progress"
        className="mx-auto mt-[clamp(48px,5vw,60px)] grid max-w-[560px] list-none grid-cols-[minmax(0,1fr)_minmax(40px,120px)_minmax(0,1fr)] items-center p-0"
      >
        <li className="grid justify-items-center gap-2.5 text-sm font-bold leading-[1.35] text-[#F3DCCB]">
          <i className="grid size-[46px] place-items-center rounded-full border-2 border-white bg-white not-italic text-[var(--mc-orange-dark)]">
            <CheckCircle className="size-6" />
          </i>
          Registered
        </li>
        <li aria-hidden className="mt-[23px] h-0.5 self-start bg-[linear-gradient(90deg,#fff_0_50%,rgba(255,255,255,.3)_50%)]" />
        <li aria-current="step" className="grid justify-items-center gap-2.5 text-sm font-bold leading-[1.35] text-white">
          <i className="grid size-[46px] place-items-center rounded-full border-2 border-[var(--mc-orange)] bg-[var(--mc-orange)] text-[17px] font-extrabold not-italic animate-[mc-ring_2.2s_ease-out_infinite] motion-reduce:animate-none">
            2
          </i>
          Join WhatsApp
        </li>
      </ol>

      <ClassicCta href={whatsappUrl} foldColor="#2A1A11" onDark wrapperClassName="mt-10">
        Join the WhatsApp community now
      </ClassicCta>
      <p className="mt-[18px] text-sm font-medium leading-[1.5] text-[#D9BBA6]">
        Your access link is shared <strong className="font-extrabold">only</strong> in the community.
      </p>

      <SlabEdge fill="#FCF1E8" className="absolute inset-x-0 -bottom-px block h-[clamp(80px,11vw,170px)] w-full" />
    </header>
  );
}
