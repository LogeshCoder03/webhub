import ChooseUsSection from "@/components/home/ChooseUsSection";
import Hero from "@/components/home/Hero";
import ServiceSection from "@/components/home/ServiceSection";
import TechWeProvided from "@/components/home/TechWeProvided";
import Testimonials, {
  TestimonialSkeleton,
} from "@/components/home/Testimonials";
import { Suspense } from "react";

const Home = async () => {
  return (
    <div className="px-6 space-y-12 py-10">
      <Hero />
      <ServiceSection />
      <ChooseUsSection />
      <TechWeProvided />
        <Suspense fallback={
            <div className="flex gap-4">
                {Array.from({length:3}).map((_,i)=><TestimonialSkeleton key={i}/>)}
            </div>
        }>
            <Testimonials/>
        </Suspense>
    </div>
  );
};

export default Home;
