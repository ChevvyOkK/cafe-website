import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Menu } from "../components/menu/Menu";
import { Process } from "../components/Process";
import { Testimonials } from "../components/Testimonials";
import { CoffeeMatcher } from "../components/quiz/CoffeeMatcher";
import { Contact } from "../components/contact/Contact";
import { Footer } from "../components/Footer";
import { LiveMenuBoard } from "../components/sections/LiveMenuBoard";
import { BlogSection } from "../components/sections/BlogSection";
import { SubscriptionSection } from "../components/sections/SubscriptionSection";
import { GiftCardSection } from "../components/sections/GiftCardSection";
import { EventsSection } from "../components/sections/EventsSection";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <LiveMenuBoard />
      <Process />
      <Testimonials />
      <EventsSection />
      <BlogSection />
      <SubscriptionSection />
      <CoffeeMatcher />
      <GiftCardSection />
      <Contact />
      <Footer />
    </>
  );
}
