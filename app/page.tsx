import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionKioto from "@/components/SectionKioto";
import SectionWork from "@/components/SectionWork";
import SectionPlanTrabajo from "@/components/SectionPlanTrabajo";
import SectionContacto from "@/components/SectionContacto";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SectionKioto />
      <SectionWork/>
      <SectionPlanTrabajo/>
      <SectionContacto />
    </>
  );
}