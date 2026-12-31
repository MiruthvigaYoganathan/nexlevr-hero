import Navbar from "@/components/Navbar";
import { TasksSection } from "@/components/NavSections";

export default function TasksPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <TasksSection />
    </main>
  );
}
