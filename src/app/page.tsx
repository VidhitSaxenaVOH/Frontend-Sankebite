import Image from "next/image";
import HeroCarousel from "./components/HeroCarousel";
import OverviewSection from "./components/OverviewSection";
import ModulesSection from "./components/ModulesSection";
import IecMaterials from "./components/IecMaterials";
import CertificationSection from "./components/CertificationSection";
import ImageCarousel from "./components/ImageCarousel";

export default function Home() {
  const imageUrls = [
    '/hero1.jpg',
    '/hero2.jpg',
    '/hero3.jpg',
  ]
  return (
     <div>
     
      
      {/* Add padding-top to account for fixed navbar */}
      <main className="pt-16">
        {/* <section id="overview" className="min-h-screen p-8">
          <h2 className="text-3xl font-bold mb-4">Overview</h2>
          <p>Your overview content here...</p>
        </section> */}
        <section  className="relative">
      <HeroCarousel
        images={imageUrls}
        title="NATIONAL INITIATIVE ON SNAKEBITE ENVENOMATION: STRENGTHENING INDIA’S MEDICAL RESPONS"
        subtitle="SNAKE BITE MANAGEMENT CERTIFICATION (SBMC)"
      />
    </section>
    <section className="relative" id="overview">
      <OverviewSection/>
    </section>

        <section id="modules" className="relative">
          <ModulesSection/>
        </section>

        <section id="iec-material" className="relative">
         <IecMaterials/>
        </section>

        <section id="certification" className="relative">
          <CertificationSection/>
        </section>

        <section id="" className="relative">
          <ImageCarousel/>
        </section>
      </main>
    </div>
  );
}
