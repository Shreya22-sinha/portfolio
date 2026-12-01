import Deck, { type Chapter } from "@/components/deck/Deck";
import AboutPanel from "@/components/panels/AboutPanel";
import ContactPanel from "@/components/panels/ContactPanel";
import ExperiencePanel from "@/components/panels/ExperiencePanel";
import HomePanel from "@/components/panels/HomePanel";
import ProjectsPanel from "@/components/panels/ProjectsPanel";
import ResearchPanel from "@/components/panels/ResearchPanel";

const chapters: Chapter[] = [
  { id: "home", label: "Home", blurb: "Who I am and what's live right now.", node: <HomePanel /> },
  { id: "projects", label: "Projects", blurb: "SubSense, PM Prep Quest and Vibeshelf.", node: <ProjectsPanel /> },
  { id: "experience", label: "Experience", blurb: "What I owned at NPST and as a teacher, and the impact.", node: <ExperiencePanel /> },
  { id: "research", label: "Research", blurb: "Three papers on adaptive traffic control.", node: <ResearchPanel /> },
  { id: "about", label: "About", blurb: "Background, education and skills.", node: <AboutPanel /> },
  { id: "contact", label: "Contact", blurb: "Email, LinkedIn, GitHub and résumé.", node: <ContactPanel /> },
];

export default function Home() {
  return <Deck chapters={chapters} />;
}
