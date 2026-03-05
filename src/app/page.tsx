"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import OurStory from "@/components/OurStory";
import PhotoGallery from "@/components/PhotoGallery";
import ReasonsILoveYou from "@/components/ReasonsILoveYou";
import LoveLetter from "@/components/LoveLetter";
import PromisesForever from "@/components/PromisesForever";
import Countdown from "@/components/Countdown";
import FinalMessage from "@/components/FinalMessage";
import WelcomeModal from "@/components/WelcomeModal";
import ConfettiHearts from "@/components/ConfettiHearts";
import FavorButton from "@/components/FavorButton";
import SectionHearts from "@/components/SectionHearts";

export default function Home() {
  const [confettiTrigger, setConfettiTrigger] = useState(false);

  const handleModalClose = () => {
    setConfettiTrigger(true);
    setTimeout(() => setConfettiTrigger(false), 100);
  };

  return (
    <main className="min-h-screen">
      <ConfettiHearts trigger={confettiTrigger} />
      <WelcomeModal onClose={handleModalClose} />
      <Navigation />
      <Hero />
      <SectionHearts sectionId="nuestra-historia">
        <OurStory />
      </SectionHearts>
      <SectionHearts sectionId="nuestras-fotos">
        <PhotoGallery />
      </SectionHearts>
      <ReasonsILoveYou />
      <SectionHearts sectionId="carta-de-amor">
        <LoveLetter />
      </SectionHearts>
      <SectionHearts sectionId="para-siempre">
        <PromisesForever />
      </SectionHearts>
      <Countdown />
      <FinalMessage />
      <FavorButton />
    </main>
  );
}
