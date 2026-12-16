import { updateProfile, uploadProfileImage } from "@/api";
import type { UpdateProfilePayload } from "@/validations";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => updateProfile(payload),
    onSuccess: (response) => {
      queryClient.setQueryData(["user"], response);
    },
  });
}

export function useUploadProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadProfileImage,
    onSuccess: (response) => {
      queryClient.setQueryData(["user"], (current: typeof response | undefined) =>
        current
          ? {
              ...current,
              data: { ...current.data, ...response.data },
            }
          : response,
      );
    },
  });
}
