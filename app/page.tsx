import StudentCard from "@/components/student";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 p-8">
      <StudentCard name="Kaushik" course="FSD" rollNumber="101" />
      <StudentCard name="John" course="FDE" rollNumber="102" />
    </main>
  );
}
