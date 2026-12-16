import apiClient from "@/lib/apiClient";
import type { ApiResponse, User } from "@/types";
import type { UpdateProfilePayload } from "@/validations";

export function updateProfile(payload: UpdateProfilePayload) {
  return apiClient<ApiResponse<User>>("/user/profile", {
    method: "PATCH",
    body: payload,
  });
}

export function uploadProfileImage(file: File) {
  const formData = new FormData();
  formData.append("profileImage", file);

  return apiClient<ApiResponse<User>>("/user/profile-image", {
    method: "PATCH",
    body: formData,
  });
}
