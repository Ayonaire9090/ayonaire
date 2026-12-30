import { cn } from "@/lib/utils";
import { RichText } from "@/components/masterclass-optin/shared/rich-text";
import { bodyLarge, h2, hand, section, wrap } from "@/components/masterclass-optin/spotlight/styles";

const months = Array.from({ length: 12 }, (_, i) => i + 1);

/** "Believe it or not…": earnings claim with a 12-month bar chart and a clear disclaimer. */
export function OpportunitySection() {
  return (
    <section id="opportunity" className={cn(section, "pt-[clamp(60px,6vw,90px)]")}>
      <div className={cn(wrap, "grid gap-[clamp(48px,6vw,76px)]")}>
        <div className="text-center">
          <p className={hand}>Believe it or not…</p>
          <h2 className={h2}>
            <RichText text="International AI Forward[m] Deployed[d] Engineering Roles[m] Can Pay[d] $5,000–$12,000+[m] Per Month." />
          </h2>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-end gap-[clamp(36px,6vw,84px)] max-[700px]:grid-cols-1 max-[700px]:text-center">
          <div className={cn(bodyLarge, "leading-[1.8] [&_p]:max-w-[31ch] [&_p]:text-pretty [&_p+p]:mt-6 max-[700px]:[&_p]:mx-auto max-[700px]:[&_p]:max-w-[24ch]")}>
            <p>
              <RichText text="Imagine earning **$5,000 monthly** helping businesses **build AI agents, automate operations** and deploy intelligent systems." />
            </p>
            <p>
              <RichText text="That’s **$60,000 a year** solving real business problems with AI." />
            </p>
          </div>

          <div
            role="img"
            aria-label="$5,000 a month adds up to $60,000 over twelve months"
            className="relative flex h-[clamp(230px,27vw,330px)] items-end gap-[clamp(4px,.8vw,10px)] pt-16 text-left"
          >
            {months.map((m) => (
              <i
                key={m}
                style={{ height: `${(m / 12) * 100}%` }}
                className={cn("flex-1 rounded-t-md", m === 12 ? "bg-[var(--sp-heading)]" : "bg-[linear-gradient(#F9A877,#F46720)]")}
              />
            ))}
            <span className="absolute bottom-[calc((100%-64px)*.34+12px)] left-0 font-[family-name:var(--font-melodrama)] text-[clamp(28px,3.6vw,46px)] font-medium leading-none text-[var(--sp-heading)]">
              $5,000
              <em className="block text-sm font-semibold not-italic leading-[1.4] text-[var(--sp-muted)]">month 1</em>
            </span>
            <span className="absolute right-0 top-0 text-right font-[family-name:var(--font-melodrama)] text-[clamp(28px,3.6vw,46px)] font-medium leading-none text-[var(--sp-heading)]">
              $60,000
              <em className="block text-sm font-semibold not-italic leading-[1.4] text-[var(--sp-muted)]">month 12</em>
            </span>
          </div>
        </div>

        <p className="mx-auto max-w-[62ch] text-center text-base leading-[1.75] text-[var(--sp-muted)] max-[700px]:max-w-[31ch]">
          <em>
            <RichText text="These are potential earnings for selected international roles, particularly experienced positions—**not guaranteed salaries for new entrants**." />
          </em>
        </p>
      </div>
    </section>
  );
}
