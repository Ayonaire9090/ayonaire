"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { trackEvent } from "@/lib/events";
import {
  MasterclassRegistrationSchema,
  type MasterclassRegistrationValues,
} from "@/schemas/masterclass-registration";

/** Saves a registration through the existing /api/register route (Supabase "registrations" table). */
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

/**
 * Form state for a masterclass sign-up. Used by both the pop-up and the inline form.
 * @param formName  analytics label, e.g. "AI/ML Engineering Masterclass"
 * @param source    which button or form the sign-up came from, e.g. "hero-cta"
 */
export function useMasterclassRegistration(formName: string, source: string) {
  const [registeredName, setRegisteredName] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<MasterclassRegistrationValues>({
    resolver: zodResolver(MasterclassRegistrationSchema),
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await registerForMasterclass(values);
      trackEvent.leadCapture("signup", formName, source);
      setRegisteredName(values.fullName.split(/\s+/)[0] || "");
    } catch {
      setServerError("We couldn’t save your spot. Check your connection and try again.");
    }
  });

  return { form, onSubmit, registeredName, serverError };
}
