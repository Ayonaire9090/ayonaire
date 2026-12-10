"use client";

import { useState } from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthHeader, AuthSubmitButton } from "@/components/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useGetCourseCategories } from "@/hooks/api/use-courses";
import { useApplyInstructorMutation } from "@/hooks/api/use-instructor";
import { useAuthStore } from "@/store/auth.store";
import { normalizeDashboardRole } from "@/lib/auth/roles";

export default function InstructorApplicationPage() {
  const token = useAuthStore(state => state.token);
  const user = useAuthStore(state => state.user);
  const categories = useGetCourseCategories(Boolean(token && user));
  const application = useApplyInstructorMutation();
  const [category, setCategory] = useState("");
  const [bio, setBio] = useState("");
  const [expertise, setExpertise] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const skills = expertise.split(",").map(item => item.trim()).filter(Boolean);
    if (!category || !bio.trim() || !skills.length) {
      toast.error("Choose a category and provide your bio and expertise.");
      return;
    }
    try {
      await application.mutateAsync({ instructorCourseCategory: category, bio: bio.trim(), expertise: skills });
      setSubmitted(true);
      toast.success("Instructor application submitted.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit your application.");
    }
  };

  if (!token || !user) return <>
    <AuthHeader title="Sign in to apply" description="Sign in to your verified account before submitting your instructor application." className="mb-7" />
    <Button asChild className="w-full"><Link href="/auth/instructor/signin?apply=1">Sign in to continue</Link></Button>
  </>;

  if (normalizeDashboardRole(user.role) !== "student") return <>
    <AuthHeader title="You're already signed in" description="Use your existing dashboard to manage your account." className="mb-7" />
    <Button asChild className="w-full"><Link href={`/dashboard/${normalizeDashboardRole(user.role)}`}>Go to dashboard</Link></Button>
  </>;

  if (submitted) return <div className="flex flex-col items-center text-center">
    <BadgeCheck className="mb-5 size-14 text-primary" />
    <AuthHeader title="Application submitted" description="An administrator will review your application. Your instructor access becomes available after approval." className="mb-7" />
    <Button asChild className="w-full"><Link href="/dashboard/student">Go to dashboard</Link></Button>
  </div>;

  return <>
    <AuthHeader title="Apply to teach" description="Tell us about your teaching experience. An administrator will review your application." className="mb-7" />
    <form onSubmit={submit} className="space-y-5">
      <div className="space-y-2"><Label htmlFor="instructor-category">Course category</Label><select id="instructor-category" className="h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm" value={category} onChange={event => setCategory(event.target.value)} required disabled={categories.isLoading}><option value="">{categories.isLoading ? "Loading categories…" : "Select a category"}</option>{categories.data?.data?.map(item => <option key={item._id} value={item._id}>{item.title}</option>)}</select>{categories.isError ? <p role="alert" className="text-sm text-red-600">Could not load course categories. <button type="button" className="underline" onClick={() => categories.refetch()}>Try again</button></p> : !categories.isLoading && !categories.data?.data?.length ? <p className="text-sm text-muted-foreground">No course categories are available yet. Please contact support.</p> : null}</div>
      <div className="space-y-2"><Label htmlFor="instructor-bio">Short bio</Label><Textarea id="instructor-bio" value={bio} onChange={event => setBio(event.target.value)} maxLength={500} required placeholder="Tell us about your experience and what you teach." /></div>
      <div className="space-y-2"><Label htmlFor="instructor-expertise">Areas of expertise</Label><Input id="instructor-expertise" value={expertise} onChange={event => setExpertise(event.target.value)} required placeholder="For example: React, TypeScript" /><p className="text-xs text-muted-foreground">Separate each area with a comma.</p></div>
      <AuthSubmitButton isLoading={application.isPending} disabled={categories.isLoading || categories.isError}>Submit application</AuthSubmitButton>
    </form>
  </>;
}
