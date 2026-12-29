import { Header } from "@/components/Header";
import { MobileTabBar } from "@/components/MobileTabBar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Work } from "@/components/Work";
import { Skills } from "@/components/Skills";
import { Interview } from "@/components/Interview";
import { SideProjects } from "@/components/SideProjects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Skills />
        <Interview />
        <SideProjects />
        <Contact />
      </main>
      <MobileTabBar />
    </>
  );
}
