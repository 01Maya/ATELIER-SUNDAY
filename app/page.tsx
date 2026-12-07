import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Collections from "@/components/Collections";
import Process from "@/components/Process";
import Lookbook from "@/components/Lookbook";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Collections />
        <Process />
        <Lookbook />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
