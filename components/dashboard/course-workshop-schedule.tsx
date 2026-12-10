"use client";

import { useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CalendarDays } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { workshopsApi } from "@/lib/api/endpoints/workshops";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const field = "w-full rounded-lg border border-input bg-background p-2 text-sm";

export function CourseWorkshopSchedule() {
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [days, setDays] = useState<number[]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const request = useRef<{ payload: string; id: string } | null>(null);
  const queryClient = useQueryClient();
  const courses = useQuery({ queryKey: ["workshop-courses"], queryFn: workshopsApi.courses, enabled: open });
  const organizers = useQuery({ queryKey: ["workshop-recording-organizers"], queryFn: workshopsApi.recordingOrganizers, enabled: open });
  const lessons = useQuery({ queryKey: ["workshop-lessons", course], queryFn: () => workshopsApi.lessons(course), enabled: open && !!course });
  const dates = useMemo(() => {
    if (!first || !last || first > last || !days.length) return [];
    const cursor = new Date(`${first}T12:00:00`);
    const final = new Date(`${last}T12:00:00`);
    if (!Number.isFinite(cursor.getTime()) || !Number.isFinite(final.getTime())) return [];
    const result: string[] = [];
    for (let n = 0; cursor <= final && n < 367; n++, cursor.setDate(cursor.getDate() + 1)) {
      if (days.includes(cursor.getDay())) result.push(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`);
    }
    return result;
  }, [first, last, days]);
  const create = useMutation({ mutationFn: workshopsApi.createSchedule, onSuccess: (result) => {
    void queryClient.invalidateQueries({ queryKey: ["workshops"] });
    toast.success(`${result.data?.created ?? dates.length} classes scheduled.`);
    setOpen(false); setCourse(""); setDescription(""); setLink(""); setOrganizer(""); setFirst(""); setLast(""); setStart(""); setEnd(""); setDays([]); setMapping({}); setError(""); request.current = null;
  }, onError: e => setError(e instanceof Error ? e.message : "Could not create the schedule.") });
  const submit = () => {
    setError("");
    if (!course || !description.trim() || !link.trim() || !organizer || !first || !last || !start || !end || !days.length) return setError("Complete all schedule details.");
    if ((new Date(`${last}T12:00:00`).getTime() - new Date(`${first}T12:00:00`).getTime()) > 365 * 86400000 || first > last) return setError("Choose a date range of at most one year.");
    if (!dates.length || dates.length > 100) return setError("Choose between 1 and 100 class dates.");
    if (dates.some(date => !mapping[date]) || new Set(dates.map(date => mapping[date])).size !== dates.length) return setError("Select a different lesson for every class.");
    const meetings = dates.map(date => ({ lessonId: mapping[date], startDate: new Date(`${date}T${start}`), endDate: new Date(`${date}T${end}`) }));
    if (meetings.some((m, i) => {
      const localTime = (d: Date) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      return !Number.isFinite(m.startDate.getTime()) || !Number.isFinite(m.endDate.getTime()) || m.startDate <= new Date() || m.endDate <= m.startDate || localTime(m.startDate) !== start || localTime(m.endDate) !== end || m.startDate.getDate() !== Number(dates[i].slice(-2));
    })) return setError("Each class must start in the future and end later on the same day. Check for times skipped by a time-zone change.");
    const payload = { courseId: course, description: description.trim(), platformLink: link.trim(), recordingOrganizer: organizer, meetings: meetings.map(m => ({ ...m, startDate: m.startDate.toISOString(), endDate: m.endDate.toISOString() })) };
    const signature = JSON.stringify(payload);
    if (request.current?.payload !== signature) request.current = { payload: signature, id: crypto.randomUUID() };
    create.mutate({ ...payload, requestId: request.current.id });
  };
  return <>
    <Button variant="outline" onClick={() => setOpen(true)}>Create recurring schedule</Button>
    <Dialog open={open} onOpenChange={value => { if (!create.isPending) setOpen(value); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader><DialogTitle>Create a recurring class schedule</DialogTitle><DialogDescription>Set the meeting details once, then choose a different lesson for each class. Times use your device time zone ({Intl.DateTimeFormat().resolvedOptions().timeZone}).</DialogDescription></DialogHeader>
        <div className="space-y-4">
          <label className="block text-sm font-medium">Course<select className={field} value={course} onChange={e => { setCourse(e.target.value); setMapping({}); }}><option value="">Select a course</option>{courses.data?.data?.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}</select></label>
          <label className="block text-sm font-medium">Class description<textarea className={field} value={description} onChange={e => setDescription(e.target.value)} /></label>
          <label className="block text-sm font-medium">Google Meet link<input className={field} type="url" value={link} onChange={e => setLink(e.target.value)} placeholder="https://meet.google.com/abc-defg-hij" /></label>
          <label className="block text-sm font-medium">Google recording organizer<select className={field} value={organizer} onChange={e => setOrganizer(e.target.value)}><option value="">Select an organizer</option>{organizers.data?.data?.map(email => <option key={email} value={email}>{email}</option>)}</select></label>
          {(courses.isError || organizers.isError || lessons.isError) && <p role="alert" className="text-sm text-red-600">Could not load schedule options. Close and try again.</p>}
          <div className="space-y-2">
            <p id="schedule-date-label" className="text-sm font-medium">Class date range</p>
            <Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="outline" aria-labelledby="schedule-date-label schedule-date-value" className="h-auto w-full justify-start gap-3 rounded-xl px-4 py-3 text-left font-normal">
                  <span className="rounded-lg bg-primary/10 p-2 text-primary"><CalendarDays className="size-5" /></span>
                  <span id="schedule-date-value" className="flex min-w-0 flex-col"><span className="text-sm font-medium">{first ? format(new Date(`${first}T12:00:00`), "MMM d, yyyy") : "Choose first date"}{last ? ` – ${format(new Date(`${last}T12:00:00`), "MMM d, yyyy")}` : ""}</span><span className="text-xs text-muted-foreground">Select the first and last class dates</span></span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="z-[100] w-auto rounded-2xl border border-gray-100 p-2 shadow-xl">
                <Calendar mode="range" selected={first ? { from: new Date(`${first}T12:00:00`), to: last ? new Date(`${last}T12:00:00`) : undefined } : undefined} onSelect={range => { setFirst(range?.from ? format(range.from, "yyyy-MM-dd") : ""); setLast(range?.to ? format(range.to, "yyyy-MM-dd") : ""); }} disabled={{ before: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) }} className="rounded-xl [--cell-size:--spacing(10)]" />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-2 gap-3"><label className="text-sm font-medium">Start time<input className={field} type="time" value={start} onChange={e => setStart(e.target.value)} /></label><label className="text-sm font-medium">End time<input className={field} type="time" value={end} onChange={e => setEnd(e.target.value)} /></label></div>
          <fieldset><legend className="text-sm font-medium">Repeat on</legend><div className="mt-2 flex flex-wrap gap-3">{weekdays.map((day, i) => <label key={day} className="flex items-center gap-1 text-sm"><input type="checkbox" checked={days.includes(i)} onChange={e => setDays(current => e.target.checked ? [...current, i] : current.filter(d => d !== i))} />{day.slice(0, 3)}</label>)}</div></fieldset>
          {dates.length > 0 && <section><h3 className="font-semibold">Choose one lesson for each class ({dates.length})</h3><p className="text-xs text-muted-foreground">Create published, unlocked lessons in the course first. Each recording will be attached to its selected lesson.</p><div className="mt-3 max-h-64 space-y-2 overflow-y-auto">{dates.slice(0, 100).map(date => <label key={date} className="grid items-center gap-2 text-sm sm:grid-cols-[150px_1fr]"><span>{new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span><select className={field} value={mapping[date] ?? ""} onChange={e => setMapping(m => ({ ...m, [date]: e.target.value }))}><option value="">Select a lesson</option>{lessons.data?.data?.map(l => <option key={l._id} value={l._id}>{l.module?.title ? `${l.module.title} / ` : ""}{l.title}</option>)}</select></label>)}</div></section>}
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <p className="text-xs text-muted-foreground">The meeting must still be recorded in Google Meet. Review the dates and lesson mapping before creating the schedule.</p>
          <div className="flex justify-end gap-2"><Button variant="outline" disabled={create.isPending} onClick={() => setOpen(false)}>Cancel</Button><Button disabled={create.isPending} onClick={submit}>{create.isPending ? "Creating…" : "Create schedule"}</Button></div>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
