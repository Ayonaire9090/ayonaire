import { apiClient } from "../client";
import { ApiResponse } from "../types";

export interface CreateWorkshopPayload {
  recordingOrganizer?: string;
  courseId: string;
  lessonId: string;
  title: string;
  description: string;
  platform: {
    name: string;
    link: string;
    type: string;
  };
  startDate: string;
  endDate: string;
}

export interface EditWorkshopPayload extends Partial<CreateWorkshopPayload> {
  workShopId: string;
}

export interface WorkshopRecord {
  recordingOrganizer?: string;
  id: string;
  course: { id: string; title: string };
  lesson: { id: string; title: string };
  title: string;
  description: string;
  platform: {
    name: string;
    link: string;
    type: string;
  };
  status: "live" | "upcoming" | "completed";
  createdBy?: {
    id: string;
    name: string;
  } | null;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkshopListData {
  workshops: WorkshopRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const workshopsApi = {
  createSchedule: (payload: { requestId: string; courseId: string; description: string; platformLink: string; recordingOrganizer: string; meetings: { lessonId: string; startDate: string; endDate: string }[] }) =>
    apiClient<ApiResponse<{ created: number }>>("/api/v1/workshop/schedule", { method: "POST", body: JSON.stringify(payload), requireAuth: true }),
  recordingOrganizers: () => apiClient<ApiResponse<string[]>>("/api/v1/workshop/recording-organizers", { requireAuth: true }),
  courses: () => apiClient<ApiResponse<{ _id: string; title: string }[]>>("/api/v1/workshop/courses", { requireAuth: true }),
  lessons: (courseId: string) => apiClient<ApiResponse<{ _id: string; title: string; module?: { title: string } }[]>>(`/api/v1/workshop/courses/${courseId}/lessons`, { requireAuth: true }),
  uploadRecording: (id: string, file: File) => {
    const body = new FormData(); body.append("video", file);
    return apiClient<ApiResponse>(`/api/v1/workshop/${id}/recording`, { method: "POST", body, requireAuth: true });
  },
  create: (payload: CreateWorkshopPayload) =>
    apiClient<ApiResponse<WorkshopRecord>>("/api/v1/workshop", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  getAll: (page?: number, limit?: number) => {
    const queryParams = new URLSearchParams();
    if (page) queryParams.append("page", page.toString());
    if (limit) queryParams.append("limit", limit.toString());

    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";

    return apiClient<ApiResponse<WorkshopListData>>(`/api/v1/workshop${queryString}`, {
      method: "GET",
      requireAuth: true,
    });
  },

  getById: (id: string) =>
    apiClient<ApiResponse<WorkshopRecord>>(`/api/v1/workshop/${id}`, {
      method: "GET",
      requireAuth: true,
    }),

  edit: ({ workShopId, ...payload }: EditWorkshopPayload) =>
    apiClient<ApiResponse<WorkshopRecord>>(`/api/v1/workshop/${workShopId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  delete: (id: string) =>
    apiClient<ApiResponse>(`/api/v1/workshop/${id}`, {
      method: "DELETE",
      requireAuth: true,
    }),
};
