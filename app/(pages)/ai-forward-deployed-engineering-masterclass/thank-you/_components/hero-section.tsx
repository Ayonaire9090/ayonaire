import { AyonaireLogo } from "@/components/masterclass-optin/shared/icons";
import { ChatBubbleIcon, HandTickIcon, StepTickIcon } from "@/components/masterclass-optin/shared/thank-you/icons";
import { SlabEdge } from "@/components/masterclass-optin/spotlight/icons";
import { edge } from "@/components/masterclass-optin/spotlight/styles";
import { SpotlightCta } from "@/components/masterclass-optin/spotlight/thank-you/cta";
import { CommunityAvatar, LinkPreviewArt } from "./icons";

const bubble = "mx-3.5 mt-3.5 max-w-[88%] rounded-[4px_18px_18px_18px] bg-white px-4 py-3.5 text-[15px] leading-[1.5] shadow-[0_2px_0_rgba(90,40,10,.12)]";

export function HeroSection({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <header
      id="top"
      className="relative overflow-hidden bg-[#24170F] bg-[image:radial-gradient(at_0_0,#C4501B_0,#24170F_46%)] px-6 pt-5 text-white"
    >
      <AyonaireLogo className="ml-[max(0px,calc(50%-570px))] block h-[clamp(36px,4vw,48px)] w-auto max-[800px]:mx-auto" />
      <div className="mx-auto grid max-w-[1140px] grid-cols-[minmax(0,1.22fr)_minmax(0,.78fr)] items-center gap-[clamp(30px,5vw,80px)] max-[800px]:grid-cols-1 max-[800px]:gap-0">
        <div className="pb-[clamp(130px,16vw,230px)] pt-[clamp(44px,5vw,72px)] max-[800px]:pb-[46px] max-[800px]:pt-[42px] max-[800px]:text-center">
          <p className="mb-5 flex items-center gap-3.5 font-[family-name:var(--font-salt)] text-[17px] leading-[1.6] text-[#FFA468] max-[800px]:justify-center max-[700px]:gap-2.5 max-[700px]:text-sm">
            <HandTickIcon className="w-[34px] flex-none" />
            Registration successful!
          </p>
          <h1 className="whitespace-nowrap font-[family-name:var(--font-melodrama)] text-[clamp(56px,7.4vw,108px)] font-medium leading-[1.02] max-[800px]:text-[min(15vw,92px)]">
            You’re Almost
            <br />
            Done!
          </h1>
          <p className="mt-7 max-w-[30ch] text-[clamp(19px,1.75vw,24px)] font-bold leading-[1.55] max-[800px]:mx-auto max-[700px]:max-w-[22ch]">
            Now join the WhatsApp community to get your masterclass access link &amp; important updates.
          </p>
          <p className="mt-5 max-w-[44ch] text-[#F6E2D4] max-[800px]:mx-auto max-[700px]:max-w-[28ch]">
            Congratulations! You’ve successfully registered for our{" "}
            <b className="text-white">
              free, live &amp; <span className="whitespace-nowrap">hands-on</span> AI Forward Deployed Engineering (AIFDE) masterclass.
            </b>
          </p>
          <SpotlightCta
            href={whatsappUrl}
            foldColor="#24170F"
            icon={<ChatBubbleIcon className="size-[26px] flex-none" />}
            wrapperClassName="mt-[34px] items-start max-[800px]:items-center"
          >
            <b>Join the WhatsApp Community Now</b>
          </SpotlightCta>
          <ol aria-label="Your progress" className="mt-[34px] flex list-none items-center gap-3.5 p-0 text-base font-bold max-[800px]:justify-center max-[700px]:gap-2.5 max-[700px]:text-[15px]">
            <li className="flex items-center gap-2.5">
              <i className="grid size-9 place-items-center rounded-full bg-white not-italic text-[var(--sp-rust)]">
                <StepTickIcon className="w-5" />
              </i>
              Registered
            </li>
            <li
              aria-current="step"
              className="flex items-center gap-2.5 before:h-0.5 before:w-[clamp(24px,4vw,56px)] before:bg-[#FFA468] before:content-['']"
            >
              <i className="grid size-9 place-items-center rounded-full bg-[var(--sp-orange)] not-italic text-[#1C0D05]">2</i>
              Join WhatsApp
            </li>
          </ol>
        </div>

        <div
          aria-hidden
          className="relative h-[clamp(500px,54vw,740px)] self-end before:absolute before:inset-x-[-30%] before:bottom-0 before:top-[4%] before:bg-[radial-gradient(closest-side,rgba(255,122,46,.6),transparent)] before:content-[''] max-[800px]:h-[470px] max-[800px]:overflow-visible"
        >
          <div className="absolute left-1/2 top-0 ml-[max(-165px,-50%)] aspect-[9/19] w-[min(330px,100%)] origin-[50%_60%] rotate-[7deg] rounded-[50px] bg-[linear-gradient(120deg,#6A432E,#170B06_30%,#3B1C10)] p-[11px] shadow-[-34px_50px_70px_-20px_#000] max-[800px]:-ml-[145px] max-[800px]:w-[290px]">
            <div className="h-full overflow-hidden rounded-[40px] bg-[#FBE3D1] text-[var(--sp-ink)]">
              <div className="flex items-center gap-[11px] bg-[var(--sp-rust)] px-[18px] pb-[15px] pt-10 text-base font-extrabold leading-[1.3] text-white">
                <em className="grid size-10 flex-none place-items-center rounded-full bg-[#FFF4EA]">
                  <CommunityAvatar className="w-[27px]" />
                </em>
                Ayonaire AIFDE community
              </div>
              <div className={`${bubble} bg-[var(--sp-orange)] text-[#1C0D05]`}>
                <LinkPreviewArt className="mb-2.5 block w-full rounded-[9px]" />
                <b>Your live masterclass access link</b>
              </div>
              <div className={bubble}>
                <b>The AIFDE roadmap for 2027</b>
                <br />
                Where to start as a beginner
              </div>
              <div className={bubble}>
                <b>Freebies and bonuses</b>
              </div>
              <div className={bubble}>Updates and reminders</div>
            </div>
          </div>
        </div>
      </div>
      <SlabEdge fill="#FFF7F0" className={`${edge} z-[2]`} />
    </header>
  );
}
