import { AyonaireLogo } from "@/components/masterclass-optin/shared/icons";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { HandTickIcon, WhatsAppIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import { SlabEdge } from "@/components/masterclass-optin/spotlight/icons";
import { edge } from "@/components/masterclass-optin/spotlight/styles";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";

const nowrapDisplay = "whitespace-nowrap font-[family-name:var(--font-melodrama)] font-medium";

export function HeroSection({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <header
      id="top"
      className="relative bg-[#24170F] bg-[image:radial-gradient(at_0_0,#C4501B_0,#24170F_44%)] px-6 pb-[clamp(110px,14vw,210px)] pt-5 text-center text-white"
    >
      <AyonaireLogo className="mx-auto block h-[clamp(36px,4vw,48px)] w-auto" />
      <p className="mb-[18px] mt-[clamp(46px,5vw,68px)] flex items-center justify-center gap-4 font-[family-name:var(--font-salt)] text-[clamp(17px,1.6vw,21px)] leading-[1.6] text-[#FFA468] max-[700px]:gap-2.5 max-[700px]:text-base">
        <HandTickIcon className="w-8" />
        Registration successful!
      </p>
      <h1 className={`${nowrapDisplay} text-[clamp(60px,8.4vw,122px)] leading-[1.04] max-[700px]:text-[min(14.6vw,96px)]`}>
        <RichText text="You’re Almost[m] Done!" />
      </h1>
      <h2 className={`${nowrapDisplay} mt-[26px] text-[clamp(24px,2.9vw,40px)] leading-[1.32] max-[700px]:text-[min(6.5vw,38px)]`}>
        <RichText text="Now Join the WhatsApp[m] Community to Get[d] Your[m] Masterclass Access Link[m] & Important Updates." />
      </h2>
      <p className="mx-auto mt-6 max-w-[44ch] text-pretty text-[clamp(17px,1.5vw,20px)] text-[#F6E2D4] max-[700px]:max-w-[25ch]">
        Congratulations! You’ve successfully registered for our{" "}
        <b className="text-white">free, live &amp; hands-on AI Product Management (AI&nbsp;PM) masterclass</b>.
      </p>
      <SpotlightCta
        href={whatsappUrl}
        foldColor="#24170F"
        icon={<WhatsAppIcon className="size-[26px] flex-none" />}
        wrapperClassName="mt-[38px]"
      >
        Join the WhatsApp Community Now
      </SpotlightCta>

      <div
        role="img"
        aria-label="A two-part ticket. Your registration is done; your access link is in the WhatsApp community."
        className="relative z-[1] mx-auto mt-[clamp(56px,6vw,80px)] grid max-w-[980px] rotate-[-1deg] grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] text-left drop-shadow-[0_34px_34px_rgba(0,0,0,.5)] max-[700px]:grid-cols-1 max-[700px]:text-center"
      >
        <div className="grid content-between gap-[34px] rounded-[22px] bg-[#FFF4EA] p-[clamp(28px,3.6vw,48px)] text-[var(--sp-ink)] max-[700px]:gap-5">
          <strong className="block font-[family-name:var(--font-melodrama)] text-[clamp(31px,3.7vw,52px)] font-medium leading-[1.15] text-[var(--sp-heading)]">
            AI Product Management Masterclass
          </strong>
          <span className="flex items-center gap-3 text-base font-extrabold leading-[1.4] max-[700px]:justify-center">
            <HandTickIcon className="size-[30px] flex-none text-[var(--sp-rust)]" />
            You’re registered
          </span>
        </div>
        <div className="ml-2 grid origin-[0_100%] rotate-[3deg] content-between gap-[34px] rounded-[22px] border-l-[3px] border-dashed border-[#24170F] bg-[var(--sp-orange)] p-[clamp(28px,3.6vw,48px)] text-[#1C0D05] max-[700px]:ml-0 max-[700px]:mt-2 max-[700px]:rotate-[2deg] max-[700px]:gap-5 max-[700px]:border-l-0 max-[700px]:border-t-[3px]">
          <strong className="block font-[family-name:var(--font-melodrama)] text-[clamp(28px,2.7vw,38px)] font-medium leading-[1.15]">Your access link</strong>
          <span className="flex items-center gap-3 text-base font-extrabold leading-[1.4] max-[700px]:justify-center">
            <WhatsAppIcon className="size-[30px] flex-none" />
            In the WhatsApp community
          </span>
        </div>
      </div>
      <SlabEdge fill="#FFF7F0" className={edge} />
    </header>
  );
}
