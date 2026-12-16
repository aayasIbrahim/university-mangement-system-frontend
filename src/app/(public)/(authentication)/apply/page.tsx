import StudentApplyForm from "@/components/forms/auth/student-apply-form";
import { Container } from "@/components/site/container";

export default function ApplyPage() {
  return (
    <main className="py-12 sm:py-16">
      <Container>
        <StudentApplyForm />
      </Container>
    </main>
  );
}
