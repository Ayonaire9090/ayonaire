import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { CtaButton, CtaRow } from "@/components/masterclass-optin/spotlight/cta-button";
import { bodyLarge, h2, hand, section, statement, wrap } from "@/components/masterclass-optin/spotlight/styles";
import { BridgeNarrow, BridgeWide } from "./icons";

const p = cn(bodyLarge, "mx-auto max-w-[44ch] text-pretty max-[700px]:max-w-[25ch] [&+&]:mt-6");
const block = "text-center [&+&]:mt-[clamp(40px,5vw,60px)]";

export function OpportunitySection() {
  return (
    <section id="opportunity" className={cn(section, "pt-[clamp(60px,6vw,90px)]")}>
      <div className={wrap}>
        <div className={block}>
          <p className={hand}>Believe it or not…</p>
          <h2 className={h2}>
            <RichText text="Companies Are Investing[m] Heavily in Generative AI.[d][m] But Building an AI[m] Application Doesn’t Mean[d][m] It’s Delivering[m] Business Value." />
          </h2>
        </div>
        <div className={block}>
          <p className={p}>
            <RichText text="A company can **spend thousands of dollars** developing an AI chatbot, deploy it successfully and **still struggle to justify the investment**." />
          </p>
          <p className={cn(statement, "my-[30px] text-[clamp(34px,4vw,52px)] leading-[1.2] text-[var(--sp-heading)]")}>Why?</p>
          <p className={p}>Because building an AI application is one thing.</p>
        </div>
        <div className={block}>
          <p className="mx-auto mb-9 max-w-[29ch] text-balance font-[family-name:var(--font-melodrama)] text-[clamp(25px,2.7vw,37px)] font-medium leading-[1.4] text-[var(--sp-heading)] max-[700px]:max-w-[21ch]">
            Making sure it solves the right problem, works reliably, earns customer trust and delivers measurable ROI is another.
          </p>
          <p className={p}>
            <RichText text="That’s where **AI Product Managers** come in." />
          </p>
        </div>

        <BridgeWide className="my-[clamp(52px,6vw,80px)] block h-auto w-full max-[700px]:hidden" />
        <BridgeNarrow className="my-[clamp(52px,6vw,80px)] hidden h-auto w-full max-[700px]:block" />

        <div className="text-center">
          <p className={p}>
            <RichText text="They help companies decide **what to build, why it matters**, how AI should behave and whether the final product is **delivering results**." />
          </p>
          <p className={p}>
            <RichText text="And that’s exactly **the career opportunity** we’ll be exploring in this masterclass." />
          </p>
        </div>
        <CtaRow>
          <CtaButton source="opportunity-cta" foldColor="var(--sp-cream)">
            Yes! Show Me How
          </CtaButton>
        </CtaRow>
      </div>
    </section>
  );
}
