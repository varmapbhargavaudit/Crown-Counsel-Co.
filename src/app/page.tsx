import HeroSection from "@/components/hero-section";
import WhoWeAre from "@/components/who-we-are";
import Services from "@/components/services";
import Stats from "@/components/Stats";
import Articles from "@/components/Articles";
import Callout from "@/components/Callout";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import ContactNewsletter from "@/components/ContactNewsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Stats />
      <div id="about">
        <WhoWeAre />
      </div>
      <div id="services">
        <Services />
      </div>
      <Articles />
      <Callout />
      <div id="team">
        <Team />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <ContactNewsletter />
      </div>
      <Footer />
    </>
  );
}
