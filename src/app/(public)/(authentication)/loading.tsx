import { AuthFormSkeleton } from "@/components/auth/auth-form-skeleton";

export default function AuthenticationLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
      <AuthFormSkeleton />
    </main>
  );
}
