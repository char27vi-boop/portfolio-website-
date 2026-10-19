import { FlashCard } from "@/components/portfolio/FlashCard";
import { Hero } from "@/components/portfolio/Hero";
import { Achievements } from "@/components/portfolio/Achievements";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgressHUD } from "@/components/portfolio/ScrollProgressHUD";
import { BlockModalProvider } from "@/components/portfolio/BlockModal";

export default function Home() {
  const TOTAL_CARDS = 8;

  return (
    <BlockModalProvider>
      <main className="w-full min-h-screen bg-[#E8E6E1] text-[#0D0D0D] font-sans pt-4 md:pt-6 pb-16 px-3 sm:px-6 lg:px-8 max-w-[1520px] mx-auto">
        <ScrollProgressHUD />

        {/* Natural Editorial Header */}
        <header className="flex items-center justify-between pb-3 mb-6 border-b border-[#0D0D0D] text-[11px] font-mono select-none">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#0D0D0D]" />
            <span className="font-extrabold uppercase tracking-widest text-[#0D0D0D]">
              CHARVI MANTRI // PORTFOLIO
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#6F6D68]">
            <span className="hidden sm:inline">IIIT DHARWAD — COMPUTER SCIENCE</span>
            <span className="font-bold text-[#0D0D0D]">[ 08 SECTIONS ]</span>
          </div>
        </header>

        {/* 01. Overview & Identity */}
        <FlashCard
          cardIndex={1}
          totalCards={TOTAL_CARDS}
          sectionId="hero"
          sectionName="OVERVIEW & IDENTITY"
        >
          <Hero />
        </FlashCard>

        {/* 02. Achievements & Honors */}
        <FlashCard
          cardIndex={2}
          totalCards={TOTAL_CARDS}
          sectionId="achievements"
          sectionName="KEY ACHIEVEMENTS & HONORS"
        >
          <Achievements />
        </FlashCard>

        {/* 03. About & Background */}
        <FlashCard
          cardIndex={3}
          totalCards={TOTAL_CARDS}
          sectionId="about"
          sectionName="ABOUT & BACKGROUND"
        >
          <About />
        </FlashCard>

        {/* 04. Featured Projects & Systems */}
        <FlashCard
          cardIndex={4}
          totalCards={TOTAL_CARDS}
          sectionId="work"
          sectionName="FEATURED PROJECTS & SYSTEMS"
        >
          <Projects />
        </FlashCard>

        {/* 05. Experience & Timeline */}
        <FlashCard
          cardIndex={5}
          totalCards={TOTAL_CARDS}
          sectionId="experience"
          sectionName="EXPERIENCE & ENGAGEMENTS"
        >
          <Experience />
        </FlashCard>

        {/* 06. Technical Proficiencies */}
        <FlashCard
          cardIndex={6}
          totalCards={TOTAL_CARDS}
          sectionId="skills"
          sectionName="TECHNICAL PROFICIENCIES"
        >
          <Skills />
        </FlashCard>

        {/* 07. Education & Credentials */}
        <FlashCard
          cardIndex={7}
          totalCards={TOTAL_CARDS}
          sectionId="education"
          sectionName="EDUCATION & CERTIFICATIONS"
        >
          <Education />
        </FlashCard>

        {/* 08. Contact & Inquiries */}
        <FlashCard
          cardIndex={8}
          totalCards={TOTAL_CARDS}
          sectionId="contact"
          sectionName="CONTACT & INQUIRIES"
          inverted
        >
          <Contact />
        </FlashCard>

        <Footer />
      </main>
    </BlockModalProvider>
  );
}
