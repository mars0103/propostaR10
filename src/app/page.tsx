"use client";

import { useState, useEffect } from "react";
import Loader from "@/components/ui/Loader";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navigation from "@/components/ui/Navigation";
import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import Challenge from "@/components/sections/Challenge";
import Services from "@/components/sections/Services";
import BallGallery from "@/components/sections/BallGallery";
import UserJourney from "@/components/sections/UserJourney";
import References from "@/components/sections/References";
import Timeline from "@/components/sections/Timeline";
import Investment from "@/components/sections/Investment";
import Finale from "@/components/sections/Finale";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <>
      {!loaded && (
        <Loader onComplete={() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }} />
      )}

      <SmoothScroll>
        <main>
          <Navigation />
          <Hero />
          <Vision />
          <Challenge />
          <Services />
          <BallGallery />
          <UserJourney />
          <References />
          <Timeline />
          <Investment />
          <Finale />
        </main>
      </SmoothScroll>
    </>
  );
}
