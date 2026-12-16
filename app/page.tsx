import { Hero } from "@/components/acts/hero/Hero";
import { ActBrand } from "@/components/acts/brand/ActBrand";
import { ActAds } from "@/components/acts/ads/ActAds";
import { ActContent } from "@/components/acts/content/ActContent";
import { ActWeb } from "@/components/acts/web/ActWeb";
import { Proof } from "@/components/acts/proof/Proof";
import { Process } from "@/components/acts/process/Process";
import { Signal } from "@/components/acts/signal/Signal";

/* The journey: from dark to signal. */
export default function Home() {
  return (
    <>
      <Hero />
      <div id="services">
        <ActBrand />
        <ActAds />
        <ActContent />
        <ActWeb />
      </div>
      <Proof />
      <Process />
      <Signal />
    </>
  );
}
