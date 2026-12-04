import AppShell from "@/components/AppShell";
import TutorPanel from "@/components/TutorPanel";

export default function TutorPreviewPage() {
  return (
    <AppShell
      bannerTitle="AI Tutor Preview — Simulated Prewritten Responses"
      bannerDetail="Select a curriculum or run context and preset question to preview grounded Bangla/English tutor guidance."
    >
      <TutorPanel />
    </AppShell>
  );
}
