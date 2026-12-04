import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import LessonView from "@/components/LessonView";
import { LESSONS } from "@/data/lessons";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonDetailPage({ params }) {
  const { slug } = await params;
  const lesson = LESSONS.find((l) => l.slug === slug);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-6">
        <SimulationBanner
          title="Interactive Lesson Preview"
          detail="Accordion sections, language toggle, and comprehension quiz feedback run locally in your browser."
        />
        <LessonView lesson={lesson} />
      </main>
      <Footer />
    </div>
  );
}
