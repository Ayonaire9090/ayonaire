"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/events";
import {
  MasterclassRegistrationSchema,
  type MasterclassRegistrationValues,
} from "@/schemas/masterclass-registration";
import { CheckCircleIcon, LockIcon, PlayCircleIcon, PlayIconAlt } from "./icons";
import { masterclass } from "./content";
import { useRegistration } from "./registration-context";

/** Saves the registration through the existing /api/register route (Supabase "registrations" table). */
async function registerForMasterclass(values: MasterclassRegistrationValues) {
  const res = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Failed to register");
  return data;
}

const inputClass =
  "block h-14 w-full appearance-none rounded-[9px] border-2 border-transparent bg-white px-[18px] font-[family-name:var(--font-rope)] text-[15.5px] font-medium leading-none text-[#1E1B19] shadow-[0_2px_0_rgba(0,0,0,.08)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#8B827B] focus:border-[#F0641E] focus:shadow-[0_0_0_4px_rgba(240,100,30,.28)] aria-[invalid=true]:border-[#FF8A4C]";

const errorClass = "mx-0.5 mt-1.5 block text-left text-[12.5px] font-semibold leading-[1.4] text-[#FFB08A]";

/** "One Last Step" pop-up. Opened by every CTA and thumbnail on the page via useRegistration(). */
export function RegistrationDialog() {
  const { isOpen, source, close } = useRegistration();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [registeredName, setRegisteredName] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MasterclassRegistrationValues>({
    resolver: zodResolver(MasterclassRegistrationSchema),
    mode: "onTouched",
  });

  // Keep the native <dialog> in sync with React state (gives us focus trapping, Esc and a backdrop for free).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const onSubmit = async (values: MasterclassRegistrationValues) => {
    setServerError(null);
    try {
      await registerForMasterclass(values);
      trackEvent.leadCapture("signup", "AI/ML Engineering Masterclass", source);
      setRegisteredName(values.fullName.split(/\s+/)[0] || "");
    } catch {
      setServerError("We couldn’t save your spot. Check your connection and try again.");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="masterclass-dialog-title"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-dvh w-[min(440px,calc(100%-28px))] max-w-none overflow-y-auto overflow-x-hidden border-0 bg-transparent pb-6 pt-[92px] text-white [scrollbar-width:none] backdrop:bg-[rgba(18,13,10,.8)] backdrop:backdrop-blur-[6px] max-[520px]:w-[calc(100%-20px)] max-[520px]:pt-20"
    >
      <div className="relative rounded-3xl bg-[radial-gradient(110%_60%_at_0%_0%,rgba(240,100,30,.62),rgba(240,100,30,0)_58%),radial-gradient(70%_40%_at_100%_100%,rgba(240,100,30,.18),rgba(240,100,30,0)_70%),linear-gradient(180deg,#2A1C15_0%,#171210_100%)] px-[34px] pb-[34px] pt-[118px] text-center font-[family-name:var(--font-rope)] shadow-[0_40px_90px_-20px_rgba(0,0,0,.6),inset_0_0_0_1px_rgba(255,255,255,.06)] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 max-[520px]:rounded-[20px] max-[520px]:px-5 max-[520px]:pb-6 max-[520px]:pt-[104px]">
        {/* thumbnail sitting on the card's top edge */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[-78px] aspect-[16/9.6] w-[min(290px,82%)] -translate-x-1/2 overflow-hidden rounded-[14px] bg-[radial-gradient(80%_90%_at_100%_0%,rgba(240,100,30,.75),rgba(240,100,30,0)_60%),linear-gradient(140deg,#3B261B,#110C0A)] text-left shadow-[0_22px_44px_-12px_rgba(0,0,0,.65),0_0_0_4px_rgba(255,255,255,.08)] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,.35))] after:content-[''] max-[520px]:top-[-66px] max-[520px]:w-[min(260px,84%)]"
        >
          <small className="absolute left-4 right-4 top-[15px] z-[1] flex items-center gap-2 text-[9.5px] font-bold uppercase leading-none tracking-[.16em] text-[#FFD3B8] before:size-[7px] before:flex-none before:rounded-full before:bg-[#F0641E] before:shadow-[0_0_0_3px_rgba(240,100,30,.3)] before:content-['']">
            Free live masterclass
          </small>
          <span className="absolute left-1/2 top-[44%] z-[2] -ml-[23px] -mt-[23px] grid size-[46px] place-items-center rounded-full bg-[#F0641E] shadow-[0_0_0_7px_rgba(240,100,30,.25),0_10px_24px_rgba(0,0,0,.35)]">
            <PlayIconAlt className="ml-[3px] size-5" />
          </span>
          <b className="absolute bottom-3.5 left-4 right-4 z-[1] font-[family-name:var(--font-melodrama)] text-[19px] font-normal leading-[1.05] tracking-[-.005em] text-white">
            AI/ML
            <br />
            Engineering
          </b>
        </div>

        {registeredName === null ? (
          <>
            <h2
              id="masterclass-dialog-title"
              className="mb-3.5 text-center font-[family-name:var(--font-melodrama)] text-[clamp(38px,9vw,46px)] font-normal leading-[1.05] tracking-[-.01em] text-white"
            >
              One Last Step
            </h2>
            <p className="mx-auto mb-[26px] max-w-[31ch] text-center text-base font-medium leading-[1.6] text-white/90 max-[520px]:text-[15px]">
              <mark className="rounded-[3px] bg-[rgba(240,100,30,.38)] px-[5px] py-px text-white">Fill out the form</mark> below to get your{" "}
              <strong className="font-extrabold text-white">masterclass access link</strong>.
            </p>

            <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-3.5 text-left">
              <div>
                <label htmlFor="mc-name" className="sr-only">
                  Full Name
                </label>
                <input
                  id="mc-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Full Name"
                  aria-invalid={!!errors.fullName}
                  className={inputClass}
                  {...register("fullName")}
                />
                {errors.fullName && <em className={errorClass}>{errors.fullName.message}</em>}
              </div>
              <div>
                <label htmlFor="mc-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="mc-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your Best Email Address"
                  aria-invalid={!!errors.email}
                  className={inputClass}
                  {...register("email")}
                />
                {errors.email && <em className={errorClass}>{errors.email.message}</em>}
              </div>
              <div>
                <label htmlFor="mc-phone" className="sr-only">
                  WhatsApp Number
                </label>
                <input
                  id="mc-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="WhatsApp Number"
                  aria-invalid={!!errors.phoneNumber}
                  className={inputClass}
                  {...register("phoneNumber")}
                />
                {errors.phoneNumber && <em className={errorClass}>{errors.phoneNumber.message}</em>}
              </div>

              {serverError && (
                <p role="alert" className={cn(errorClass, "text-center text-sm")}>
                  {serverError}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex min-h-[62px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[11px] border-0 bg-[#F0641E] px-[22px] py-3.5 text-[17px] font-extrabold leading-[1.2] text-white shadow-[0_16px_30px_-12px_rgba(240,100,30,.75),inset_0_-3px_0_rgba(0,0,0,.14)] transition-[background,translate] duration-200 hover:bg-[#D9561A] active:translate-y-px disabled:cursor-progress disabled:opacity-75 max-[520px]:min-h-[58px] max-[520px]:text-base"
              >
                <PlayCircleIcon className="size-5 flex-none" />
                {isSubmitting ? "Reserving your spot…" : "Yes! Reserve My Free Spot"}
              </button>
              <p className="mt-3.5 flex items-center justify-center gap-[7px] text-center text-[12.5px] font-medium leading-normal text-white/65">
                <LockIcon className="size-3.5 flex-none" />
                100% Free. Register to receive your masterclass access link.
              </p>
            </form>
          </>
        ) : (
          <div role="status" className="grid justify-items-center gap-3 pb-1.5 pt-4 text-center">
            <CheckCircleIcon className="mx-auto size-[52px] text-[#FFB08A]" />
            <h3
              id="masterclass-dialog-title"
              className="mb-3 mt-1.5 font-[family-name:var(--font-melodrama)] text-[38px] font-normal leading-[1.05] text-white"
            >
              You’re in{registeredName ? `, ${registeredName}` : ""}!
            </h3>
            <p className="mx-auto max-w-[38ch] leading-[1.7] text-white/85 [&_strong]:text-white">
              Your spot is reserved for <strong>{masterclass.date}, {masterclass.time}</strong>. Watch your{" "}
              <strong>email and WhatsApp</strong> for your masterclass access link.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-[22px] flex min-h-[62px] w-full cursor-pointer items-center justify-center rounded-[11px] bg-[#F0641E] text-[17px] font-extrabold text-white hover:bg-[#D9561A]"
            >
              Done
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className={cn(
          "fixed right-4 top-3.5 z-[5] grid size-12 cursor-pointer place-items-center rounded-full border-0 bg-transparent font-[family-name:var(--font-rope)] text-[44px] font-light leading-none text-[#F0641E] hover:bg-white/5 hover:text-[#FF8A4C] focus-visible:shadow-[0_0_0_2px_#F0641E] focus-visible:outline-none",
          "max-[520px]:right-2 max-[520px]:top-2",
        )}
      >
        ×
      </button>
    </dialog>
  );
}
