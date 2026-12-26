"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { RichText } from "../shared/rich-text";
import { RegistrationFields } from "../shared/registration-fields";
import { TBA, type MasterclassEvent } from "../shared/types";
import { useMasterclassRegistration } from "../shared/use-masterclass-registration";
import { SlabEdge } from "./icons";
import { edge, h2, hand, section, wrap } from "./styles";
import type { SpotlightOptinContent } from "./types";

type RegisterSectionProps = {
  register: SpotlightOptinContent["register"];
  event: MasterclassEvent;
  formName: string;
};

/** "You don't have to pay a dime": event details ticket with an inline sign-up form. */
export function RegisterSection({ register, event, formName }: RegisterSectionProps) {
  const { form, onSubmit, registeredName, serverError } = useMasterclassRegistration(formName, "inline-form");

  const facts = [
    { label: "Date", value: event.date || TBA },
    { label: "Time", value: event.time || `${TBA} (WAT)` },
    { label: "Venue", value: event.venue },
    { label: "Admission", value: event.admission },
  ];

  return (
    <section id="register" className={cn(section, "bg-[linear-gradient(var(--sp-cream),var(--sp-peach))] pb-[clamp(170px,18vw,260px)]")}>
      <div className={cn(wrap, "text-center")}>
        <p className={hand}>And the beautiful thing about it?</p>
        <h2 className={h2}>
          <RichText text="You Don’t Have to Pay[m] a Dime to Attend." />
        </h2>
        {register.intro.map((p) => (
          <p key={p} className="mx-auto mt-[26px] max-w-[50ch] text-pretty max-[700px]:max-w-[27ch]">
            <RichText text={p} />
          </p>
        ))}

        <div className="mx-auto mt-[clamp(48px,5vw,68px)] grid max-w-[1000px] grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] overflow-hidden rounded-[26px] text-left shadow-[0_40px_70px_-46px_rgba(80,30,5,.7)] max-[760px]:grid-cols-1">
          <dl className="m-0 grid content-center gap-[26px] bg-[#2A1911] p-[clamp(32px,4vw,52px)] text-white max-[760px]:gap-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-[family-name:var(--font-salt)] text-sm leading-normal text-[#FFA468]">{f.label}</dt>
                <dd className="mt-1 font-[family-name:var(--font-melodrama)] text-[clamp(25px,2.4vw,31px)] font-medium leading-[1.25]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-white p-[clamp(32px,4vw,52px)] max-[700px]:px-[22px] max-[700px]:py-8">
            {registeredName === null ? (
              <>
                <h3 className="mb-6 font-[family-name:var(--font-melodrama)] text-[clamp(29px,3vw,38px)] font-medium leading-[1.2] text-[var(--sp-heading)] max-[700px]:text-[26px]">
                  {register.formTitle}
                </h3>
                <RegistrationFields
                  form={form}
                  serverError={serverError}
                  onSubmit={onSubmit}
                  idPrefix="mc-inline"
                  variant="light"
                  className="gap-[18px]"
                  placeholders={{
                    fullName: "Enter your full name",
                    email: "Enter your email address",
                    phoneNumber: "Enter your WhatsApp number",
                  }}
                  submit={
                    <button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      style={{ "--fold": "#fff" } as CSSProperties}
                      className="relative mt-2 inline-flex min-h-[66px] cursor-pointer items-center justify-center rounded-[18px] border-0 bg-[var(--sp-orange)] px-[42px] py-[18px] text-[clamp(17px,1.5vw,20px)] font-extrabold leading-[1.3] text-[#1C0D05] shadow-[0_18px_28px_-14px_rgba(40,20,10,.55)] transition-[background,translate] duration-200 after:absolute after:-right-px after:-top-px after:size-7 after:rounded-tr-[18px] after:bg-[linear-gradient(225deg,var(--fold)_0_50%,#A9400F_50%)] after:content-[''] hover:-translate-y-0.5 hover:bg-[#FF8443] disabled:opacity-70 max-[700px]:min-h-[60px] max-[700px]:px-[18px] max-[700px]:py-4 max-[700px]:text-base"
                    >
                      {form.formState.isSubmitting ? "Reserving your spot…" : "Yes! Reserve My Free Spot"}
                      <span aria-hidden className="ml-2.5">
                        →
                      </span>
                    </button>
                  }
                />
              </>
            ) : (
              <div role="status">
                <h3 className="mb-2.5 font-[family-name:var(--font-melodrama)] text-[clamp(29px,3vw,38px)] font-medium leading-[1.2] text-[var(--sp-heading)]">
                  You’re in{registeredName ? `, ${registeredName}` : ""}!
                </h3>
                <p>
                  Your spot is reserved. Watch your <strong className="font-extrabold">email and WhatsApp</strong> for your masterclass access link.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-11 text-[19px] max-[700px]:mx-auto max-[700px]:max-w-[22ch]">
          <RichText text={register.closing} />
        </p>
        <p className="mt-[18px] font-[family-name:var(--font-salt)] text-[clamp(19px,2.2vw,26px)] leading-[1.6] text-[var(--sp-rust)]">
          See you at the masterclass!
        </p>
      </div>
      <SlabEdge fill="var(--sp-cream)" className={edge} />
    </section>
  );
}
