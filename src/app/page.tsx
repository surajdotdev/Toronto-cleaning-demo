import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BookingCalculator } from "@/components/BookingCalculator";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <Services />
        <WhyChooseUs />
        <BeforeAfterSlider />
        <BookingCalculator />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
