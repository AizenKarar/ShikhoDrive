import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import KitDetailClient from "@/components/KitDetailClient";
import { WORKLAB_PROJECTS } from "@/data/worklab";

export function generateStaticParams() {
  return WORKLAB_PROJECTS.map((proj) => ({ slug: proj.slug }));
}

export default async function WorkLabKitDetailPage({ params }) {
  const { slug } = await params;
  const project = WORKLAB_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-6">
        <SimulationBanner
          title="WorkLab Project Build Guide"
          detail="Follow the step-by-step instructions below. Optional kit pricing and quote requests are simulated placeholders."
        />
        <KitDetailClient project={project} />
      </main>
      <Footer />
    </div>
  );
}
