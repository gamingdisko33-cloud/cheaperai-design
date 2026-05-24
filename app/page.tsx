import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import BetaTrust from "@/components/BetaTrust";
import WorksWith from "@/components/WorksWith";
import VolumeIVComparison from "@/components/VolumeIV_Comparison";   // → Vol I
import VolumeIPricing from "@/components/VolumeI_Pricing";            // → Vol II
import VolumeIICompatibility from "@/components/VolumeII_Compatibility"; // → Vol III
import VolumeIIICatalog from "@/components/VolumeIII_Catalog";        // → Vol IV
import VolumeVSeedance from "@/components/VolumeV_Seedance";          // → Vol V
import VolumeVIPerks from "@/components/VolumeVI_Perks";              // → Vol VI
import Colophon from "@/components/Colophon";
import Footer from "@/components/Footer";
import BrandStamp from "@/components/BrandStamp";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <Masthead />
      <main>
        <Hero />
        <BetaTrust />
        <WorksWith />
        <VolumeIVComparison />
        <VolumeIPricing />
        <VolumeIICompatibility />
        <VolumeIIICatalog />
        <VolumeVSeedance />
        <VolumeVIPerks />
        <Colophon />
      </main>
      <Footer />
      <BrandStamp />
      <StickyCTA />
    </>
  );
}
