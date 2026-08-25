import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Newsletter from "./components/Newsletter";
import Services from "./components/Services";
import Servivecards from "./components/Servivecards";
import Testimonial from "./components/Testimonial";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Services />
      <Servivecards />
      <Testimonial />
      <FAQS />
      <Newsletter />
    </div>
  );
}
