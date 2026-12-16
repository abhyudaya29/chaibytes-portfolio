import type { Metadata } from "next";
import HomeNavigation from "@/components/navigation/HomeNavigation";
import AITerminalSection from "@/components/terminal/AITerminalSection";
import Footer from "@/components/agency/Footer";

export const metadata: Metadata = {
  title: "Lab | ChaiBytes",
  description: "Wire up an AI workflow on a canvas and run it. An interactive demo from the ChaiBytes lab.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <div className="min-h-screen bg-bg-base font-body text-text-primary">
      <HomeNavigation />
      <main className="pt-16">
        <AITerminalSection />
      </main>
      <Footer />
    </div>
  );
}
