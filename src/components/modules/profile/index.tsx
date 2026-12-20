"use client";

import { Camera, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGetMe, useUpdateProfile, useUploadProfileImage } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { Role } from "@/types";
import {
  UpdateProfileZodSchema,
  type UpdateProfilePayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { ErrorState } from "@/components/states/error-state";

interface ProfileModuleProps {
  role: Role;
}

interface ProfileFields {
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  address: string;
  emergencyPhone: string;
}

const emptyFields: ProfileFields = {
  firstName: "",
  middleName: "",
  lastName: "",
  phone: "",
  address: "",
  emergencyPhone: "",
};

const roleLabels: Record<Role, string> = {
  STUDENT: "Student",
  INSTRUCTOR: "Instructor",
  DEPARTMENT_ADMIN: "Department admin",
  REGISTRAR: "Registrar",
  FINANCE_ADMIN: "Finance admin",
  SUPER_ADMIN: "Super admin",
};

export default function ProfileModule({ role }: ProfileModuleProps) {
  const {
    data: userResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetMe();
  const updateProfile = useUpdateProfile();
  const uploadImage = useUploadProfileImage();
  const user = userResponse?.data;
  const [fields, setFields] = useState(emptyFields);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialFields = useRef(emptyFields);

  useEffect(() => {
    if (!user) return;
    const profileFields = {
      firstName: user.firstName ?? "",
      middleName: user.middleName ?? "",
      lastName: user.lastName ?? "",
      phone: user.phone ?? "",
      address: user.studentProfile?.address ?? "",
      emergencyPhone: user.studentProfile?.emergencyPhone ?? "",
    };
    initialFields.current = profileFields;
    setFields(profileFields);
  }, [
    user?.id,
    user?.updatedAt,
    user?.firstName,
    user?.middleName,
    user?.lastName,
    user?.phone,
    user?.studentProfile?.address,
    user?.studentProfile?.emergencyPhone,
  ]);

  const changeField = (field: keyof ProfileFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: UpdateProfilePayload = {
      firstName: fields.firstName,
      middleName: fields.middleName,
      lastName: fields.lastName,
      phone: fields.phone,
      ...(role === "STUDENT"
        ? {
            ...(fields.address !== initialFields.current.address
              ? { address: fields.address }
              : {}),
            ...(fields.emergencyPhone !==
            initialFields.current.emergencyPhone
              ? { emergencyPhone: fields.emergencyPhone }
              : {}),
          }
        : {}),
    };
    const parsed = UpdateProfileZodSchema.safeParse(payload);
    if (!parsed.success) {
      toast.add({
        title: "Check your profile details",
        description:
          parsed.error.issues[0]?.message ?? "Enter valid profile information.",
        type: "error",
      });
      return;
    }

    try {
      await updateProfile.mutateAsync(parsed.data);
      toast.add({
        title: "Profile updated",
        description: "Your account information has been saved.",
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to update profile",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const uploadSelectedImage = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.add({
        title: "Unsupported image format",
        description: "Choose a JPG, PNG, or WebP image.",
        type: "error",
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.add({
        title: "Image is too large",
        description: "Choose an image smaller than 5 MB.",
        type: "error",
      });
      return;
    }

    try {
      await uploadImage.mutateAsync(file);
      toast.add({
        title: "Profile photo updated",
        description: "Your new profile photo is now saved.",
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to upload photo",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  if (isPending) {
    return (
      <section
        aria-busy="true"
        aria-label="Loading your profile"
        className="mx-auto max-w-4xl space-y-6"
      >
        <Header />
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
            <Skeleton className="size-20 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2.5">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-64 max-w-full" />
            </div>
            <Skeleton className="h-9 w-32 rounded-lg" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <Skeleton className="h-9 w-32 rounded-lg" />
          </div>
        </div>
      </section>
    );
  }

  if (isError || !user) {
    return (
      <section className="mx-auto max-w-4xl space-y-4">
        <Header />
        <ErrorState
          title="Unable to load your profile"
          message={getApiErrorMessage(error, "Unable to load your profile.")}
          onRetry={() => void refetch()}
        />
      </section>
    );
  }

  const imageUrl = user.imageUrl?.trim();
  const initials = `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`;

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <Header />
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
          <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-[#eaf4ef] text-xl font-semibold text-[#176b5b]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={`${user.firstName} ${user.lastName}`}
                className="size-full object-cover"
              />
            ) : (
              initials || <UserRound aria-hidden="true" className="size-8" />
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-slate-900">
              {user.firstName} {user.lastName}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {roleLabels[role]} · {user.email}
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => void uploadSelectedImage(event)}
            className="sr-only"
            aria-label="Upload profile photo"
          />
          <Button
            type="button"
            variant="outline"
            disabled={uploadImage.isPending}
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera aria-hidden="true" />
            {uploadImage.isPending ? "Uploading…" : "Change photo"}
          </Button>
        </div>

        <form onSubmit={saveProfile} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <ProfileField
              label="First name"
              value={fields.firstName}
              onChange={(value) => changeField("firstName", value)}
              required
            />
            <ProfileField
              label="Middle name"
              value={fields.middleName}
              onChange={(value) => changeField("middleName", value)}
            />
            <ProfileField
              label="Last name"
              value={fields.lastName}
              onChange={(value) => changeField("lastName", value)}
              required
            />
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Email address</span>
              <Input value={user.email} readOnly disabled />
              <span className="block text-xs font-normal text-slate-500">
                Email cannot be changed here.
              </span>
            </label>
            <ProfileField
              label="Phone"
              value={fields.phone}
              onChange={(value) => changeField("phone", value)}
              type="tel"
            />
            {role === "STUDENT" && (
              <>
                <ProfileField
                  label="Emergency phone"
                  value={fields.emergencyPhone}
                  onChange={(value) => changeField("emergencyPhone", value)}
                  type="tel"
                />
                <label className="block space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                  <span>Address</span>
                  <textarea
                    value={fields.address}
                    onChange={(event) =>
                      changeField("address", event.target.value)
                    }
                    rows={3}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:border-[#176b5b] focus-visible:ring-2 focus-visible:ring-[#176b5b]/20"
                  />
                </label>
              </>
            )}
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <Button
              type="submit"
              disabled={updateProfile.isPending}
              className="bg-[#176b5b] text-white hover:bg-[#12594c]"
            >
              {updateProfile.isPending ? "Saving…" : "Save profile"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Header() {
  return (
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
        Account settings
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        My profile
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Update your contact information and profile photo.
      </p>
    </header>
  );
}

function ProfileField({
  label,
  value,
  onChange,
  required = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <Input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}
