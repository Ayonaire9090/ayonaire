"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CirclePlay, Plus, Video } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AdminDashboardButton } from "./admin-dashboard-button";
import { useQuery } from "@tanstack/react-query";
import { workshopsApi } from "@/lib/api/endpoints/workshops";
import { useCreateWorkshopMutation } from "@/hooks/api/use-workshops";

const emptyForm = { recordingOrganizer: "", courseId: "", lessonId: "", title: "", description: "", platformLink: "", startDate: "", endDate: "" };
const steps = ["Workshop details", "Schedule & meeting", "Recording & review"];
const selectClass = "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

export const AdminDashboardUploadLiveClassButton = ({ inline = false }: { inline?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const { mutate, isPending } = useCreateWorkshopMutation();
  const courses = useQuery({ queryKey: ["workshop-courses"], queryFn: workshopsApi.courses, enabled: open });
  const lessons = useQuery({ queryKey: ["workshop-lessons", form.courseId], queryFn: () => workshopsApi.lessons(form.courseId), enabled: open && !!form.courseId });
  const organizers = useQuery({ queryKey: ["workshop-recording-organizers"], queryFn: workshopsApi.recordingOrganizers, enabled: open });

  const close = (nextOpen: boolean) => {
    if (isPending) return;
    setOpen(nextOpen);
    if (!nextOpen) { setForm(emptyForm); setStep(0); setError(""); }
  };
  const validate = (current: number) => {
    if (current === 0 && (!form.courseId || !form.lessonId || !form.title.trim() || !form.description.trim())) return "Complete the course, lesson, title and description to continue.";
    if (current === 1) {
      let validMeet = false;
      try { const url = new URL(form.platformLink.trim()); validMeet = url.protocol === "https:" && url.hostname === "meet.google.com" && /^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/i.test(url.pathname); } catch { /* invalid URL */ }
      if (!validMeet) return "Enter a valid Google Meet link, such as https://meet.google.com/abc-defg-hij.";
      if (!form.startDate || !form.endDate || !Number.isFinite(new Date(form.startDate).getTime()) || !Number.isFinite(new Date(form.endDate).getTime())) return "Choose a start and end date and time.";
      if (new Date(form.endDate) <= new Date(form.startDate)) return "The end time must be after the start time.";
    }
    return "";
  };
  const next = () => { const message = validate(step); setError(message); if (!message) setStep(step + 1); };
  const submit = () => {
    for (const index of [0, 1]) { const message = validate(index); if (message) { setStep(index); setError(message); return; } }
    mutate({ recordingOrganizer: form.recordingOrganizer || undefined, courseId: form.courseId, lessonId: form.lessonId, title: form.title.trim(), description: form.description.trim(), platform: { name: "Google Meet", link: form.platformLink.trim(), type: "googleMeet" }, startDate: new Date(form.startDate).toISOString(), endDate: new Date(form.endDate).toISOString() }, {
      onSuccess: () => { toast.success("Workshop created."); setForm(emptyForm); setStep(0); setError(""); setOpen(false); },
      onError: (err) => setError(err instanceof Error ? err.message : "Could not create the workshop. Please try again."),
    });
  };
  const courseName = courses.data?.data?.find((item) => item._id === form.courseId)?.title;
  const lessonName = lessons.data?.data?.find((item) => item._id === form.lessonId)?.title;

  return <>
    {inline ? <Button type="button" onClick={() => setOpen(true)}><Plus className="size-4" /> Create workshop</Button> : <AdminDashboardButton title="Create Workshop" icon={Plus} onClick={() => setOpen(true)} />}
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-2xl">
        <DialogHeader className="border-b px-6 pb-5 pt-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">New workshop</p>
          <DialogTitle className="text-2xl tracking-tight">Create a workshop</DialogTitle>
          <DialogDescription>Set up your live class and decide where its recording belongs.</DialogDescription>
        </DialogHeader>
        <ol aria-label="Workshop creation progress" className="grid grid-cols-3 gap-2 border-b bg-muted/20 px-6 py-4 sm:gap-4 sm:px-8">
          {steps.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined} className={`flex items-center gap-2 text-xs font-medium sm:text-sm ${step === index ? "text-foreground" : "text-muted-foreground"}`}><span className={`grid size-7 shrink-0 place-items-center rounded-full border text-xs ${index <= step ? "border-primary bg-primary text-primary-foreground" : "bg-background"}`}>{index < step ? <Check className="size-4" /> : index + 1}</span><span>{label}</span></li>)}
        </ol>
        <div className="min-h-[310px] space-y-5 px-6 py-6 sm:px-8">
          {step === 0 && <>
            <div><h3 className="text-lg font-semibold">Tell students about the workshop</h3><p className="mt-1 text-sm text-muted-foreground">Choose the course and lesson, then add the class details.</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">Course<select className={selectClass} value={form.courseId} onChange={e => setForm(f => ({ ...f, courseId: e.target.value, lessonId: "" }))}><option value="">{courses.isLoading ? "Loading courses…" : "Select a course"}</option>{courses.data?.data?.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}</select>{courses.isError && <span className="block text-xs text-destructive">Could not load courses. <button type="button" className="underline" onClick={() => courses.refetch()}>Try again</button></span>}</label>
              <label className="space-y-2 text-sm font-medium">Lesson for recording<select className={selectClass} value={form.lessonId} onChange={e => setForm(f => ({ ...f, lessonId: e.target.value }))} disabled={!form.courseId || lessons.isLoading}><option value="">{lessons.isLoading ? "Loading lessons…" : "Select a lesson"}</option>{lessons.data?.data?.map(l => <option key={l._id} value={l._id}>{l.module?.title ? `${l.module.title} / ` : ""}{l.title}</option>)}</select>{lessons.isError ? <span className="block text-xs text-destructive">Could not load lessons. <button type="button" className="underline" onClick={() => lessons.refetch()}>Try again</button></span> : form.courseId && lessons.data?.data?.length === 0 ? <span className="block text-xs text-muted-foreground">Create a published, unlocked lesson first.</span> : null}</label>
            </div>
            <div className="space-y-2"><Label htmlFor="workshop-title">Workshop title</Label><Input id="workshop-title" className="h-11 rounded-xl" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Introduction to data analytics" /></div>
            <div className="space-y-2"><Label htmlFor="workshop-description">Description</Label><Textarea id="workshop-description" className="min-h-24 rounded-xl" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="What will students learn?" /></div>
          </>}
          {step === 1 && <>
            <div><h3 className="text-lg font-semibold">When and where?</h3><p className="mt-1 text-sm text-muted-foreground">Add the Google Meet link and the scheduled time.</p></div>
            <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4"><span className="rounded-lg bg-background p-2"><Video className="size-5 text-primary" /></span><div><p className="text-sm font-semibold">Google Meet</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Use the same meeting link for the live class and its recording.</p></div></div>
            <div className="space-y-2"><Label htmlFor="workshop-link">Google Meet link</Label><Input id="workshop-link" type="url" className="h-11 rounded-xl" value={form.platformLink} onChange={e => setForm(f => ({ ...f, platformLink: e.target.value }))} placeholder="https://meet.google.com/abc-defg-hij" /></div>
            <div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="workshop-start">Start date and time</Label><Input id="workshop-start" type="datetime-local" className="h-11 rounded-xl" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} /></div><div className="space-y-2"><Label htmlFor="workshop-end">End date and time</Label><Input id="workshop-end" type="datetime-local" className="h-11 rounded-xl" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} /></div></div>
            <p className="flex items-center gap-2 text-xs text-muted-foreground"><CalendarDays className="size-4" /> Times use your device’s local time.</p>
          </>}
          {step === 2 && <>
            <div><h3 className="text-lg font-semibold">Recording & review</h3><p className="mt-1 text-sm text-muted-foreground">Choose the organizer and check the details before creating.</p></div>
            <div className="space-y-2"><Label htmlFor="workshop-organizer">Recording organizer</Label><select id="workshop-organizer" className={selectClass} value={form.recordingOrganizer} onChange={e => setForm(f => ({ ...f, recordingOrganizer: e.target.value }))} disabled={organizers.isLoading}><option value="">{organizers.isLoading ? "Loading organizers…" : "No automatic recording"}</option>{organizers.data?.data?.map(email => <option key={email} value={email}>{email}</option>)}</select>{organizers.isError ? <p className="text-xs text-destructive">Could not load organizers. <button type="button" className="underline" onClick={() => organizers.refetch()}>Try again</button></p> : <p className="text-xs leading-5 text-muted-foreground">Select the Google Meet organizer to automatically add its recording to the lesson. The meeting must still be recorded.</p>}{!organizers.isLoading && !organizers.isError && !organizers.data?.data?.length && <p className="text-xs text-muted-foreground">No organizers are configured yet.</p>}</div>
            <div className="rounded-xl border bg-muted/20 p-4"><div className="mb-3 flex items-center gap-2 text-sm font-semibold"><CirclePlay className="size-4 text-primary" /> Workshop summary</div><dl className="grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-xs text-muted-foreground">Workshop</dt><dd className="mt-1 break-words font-medium">{form.title}</dd></div><div><dt className="text-xs text-muted-foreground">Course / lesson</dt><dd className="mt-1 break-words font-medium">{courseName} / {lessonName}</dd></div><div><dt className="text-xs text-muted-foreground">Start</dt><dd className="mt-1 font-medium">{form.startDate && new Date(form.startDate).toLocaleString()}</dd></div><div><dt className="text-xs text-muted-foreground">End</dt><dd className="mt-1 font-medium">{form.endDate && new Date(form.endDate).toLocaleString()}</dd></div></dl></div>
          </>}
          {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        </div>
        <div className="flex items-center justify-between gap-3 border-t px-6 py-4 sm:px-8"><Button type="button" variant="outline" onClick={() => { if (step === 0) close(false); else { setStep(step - 1); setError(""); } }} disabled={isPending}>{step === 0 ? "Cancel" : <><ArrowLeft className="size-4" /> Back</>}</Button>{step < 2 ? <Button type="button" onClick={next}>Continue <ArrowRight className="size-4" /></Button> : <Button type="button" onClick={submit} disabled={isPending}>{isPending ? "Creating…" : "Create workshop"}</Button>}</div>
      </DialogContent>
    </Dialog>
  </>;
};
