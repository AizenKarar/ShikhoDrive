import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import LessonView from "@/components/LessonView";
import { LESSONS } from "@/data/lessons";

export default function FeaturedLessonPage() {
  const lesson = LESSONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-6">
        <SimulationBanner
          title="Featured Beginner Lesson"
          detail="Explore visual analogies, Bangla/English toggle, and interactive comprehension checks."
        />
        <LessonView lesson={lesson} />
      </main>
      <Footer />
    </div>
  );
}
