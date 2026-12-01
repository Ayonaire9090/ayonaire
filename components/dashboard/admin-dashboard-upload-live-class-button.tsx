"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AdminDashboardButton } from "./admin-dashboard-button";
import { useQuery } from "@tanstack/react-query";
import { workshopsApi } from "@/lib/api/endpoints/workshops";
import { useCreateWorkshopMutation } from "@/hooks/api/use-workshops";

const emptyForm = {
  courseId: "",
  lessonId: "",
  title: "",
  description: "",
  platformName: "",
  platformLink: "",
  startDate: "",
  endDate: "",
};

export const AdminDashboardUploadLiveClassButton = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const { mutate, isPending } = useCreateWorkshopMutation();
  const { data: courses } = useQuery({ queryKey: ["workshop-courses"], queryFn: workshopsApi.courses, enabled: open });
  const { data: lessons } = useQuery({ queryKey: ["workshop-lessons", form.courseId], queryFn: () => workshopsApi.lessons(form.courseId), enabled: open && !!form.courseId });

  const handleSubmit = () => {
    if (
      !form.courseId || !form.lessonId ||
      !form.title.trim() ||
      !form.description.trim() ||
      !form.platformLink.trim() ||
      !form.startDate ||
      !form.endDate
    ) {
      toast.error("Please fill in title, description, meeting link, start and end date.");
      return;
    }

    if (new Date(form.endDate) <= new Date(form.startDate)) {
      toast.error("End date must be after the start date.");
      return;
    }

    mutate(
      {
        courseId: form.courseId,
        lessonId: form.lessonId,
        title: form.title.trim(),
        description: form.description.trim(),
        platform: {
          name: form.platformName.trim() || "Google Meet",
          link: form.platformLink.trim(),
          type: "googleMeet",
        },
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate).toISOString(),
      },
      {
        onSuccess: () => {
          toast.success("Workshop created.");
          setForm(emptyForm);
          setOpen(false);
        },
        onError: (error) => {
          toast.error(error instanceof Error ? error.message : "Could not create the workshop.");
        },
      },
    );
  };

  return (
    <>
      <AdminDashboardButton
        title="Create Workshop"
        icon={Plus}
        onClick={() => setOpen(true)}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create Workshop</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-2">
            <label className="flex flex-col gap-1.5 text-sm">Course
              <select className="rounded-md border p-2" value={form.courseId} onChange={e => setForm(f => ({ ...f, courseId: e.target.value, lessonId: "" }))}>
                <option value="">Select a course</option>{courses?.data?.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm">Lesson for the recording
              <select className="rounded-md border p-2" value={form.lessonId} onChange={e => setForm(f => ({ ...f, lessonId: e.target.value }))} disabled={!form.courseId}>
                <option value="">Select a lesson</option>{lessons?.data?.map(l => <option key={l._id} value={l._id}>{l.module?.title ? `${l.module.title} ? ` : ""}{l.title}</option>)}
              </select>
              {form.courseId && lessons?.data?.length === 0 && <span>Create a published, unlocked lesson in this course first.</span>}
            </label>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="workshop-title">Title</Label>
              <Input
                id="workshop-title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Intro to Data Analytics"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="workshop-description">Description</Label>
              <Textarea
                id="workshop-description"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="What will this class cover?"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="workshop-platform">Platform</Label>
                <Input
                  id="workshop-platform"
                  value={form.platformName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, platformName: e.target.value }))
                  }
                  placeholder="Google Meet"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="workshop-link">Google Link</Label>
                <Input
                  id="workshop-link"
                  type="url"
                  value={form.platformLink}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, platformLink: e.target.value }))
                  }
                  placeholder="https://meet.google.com/..."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="workshop-start">Start</Label>
                <Input
                  id="workshop-start"
                  type="datetime-local"
                  value={form.startDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, startDate: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="workshop-end">End</Label>
                <Input
                  id="workshop-end"
                  type="datetime-local"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, endDate: e.target.value }))
                  }
                />
              </div>
            </div>

            <Button onClick={handleSubmit} disabled={isPending} className="mt-2">
              {isPending ? "Creating..." : "Create Workshop"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
