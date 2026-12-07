import { Admissions } from "@/components/home/admissions";
import { CampusLife } from "@/components/home/campus-life";
import { Cta } from "@/components/home/cta";
import { Hero } from "@/components/home/hero";
import { NewsEvents } from "@/components/home/news-events";
import { Programs } from "@/components/home/programs";
import { Stats } from "@/components/home/stats";
import { Testimonials } from "@/components/home/testimonials";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Programs />
      <WhyChoose />
      <CampusLife />
      <Admissions />
      <Testimonials />
      <NewsEvents />
      <Cta />
    </>
  );
}
