import { Header as Navbar } from "@/components/navbar/navbar";
import { Hero as HeroAnimated } from "@/components/hero/hero-animated";
import { Feature as AboutFeatureWithImage } from "@/components/about/feature-with-image";
import ScrollStack, { ScrollStackItem } from "@/components/services/scroll-stack";
import { Timeline } from "@/components/tech domains/timeline";
import LogoCloud from "@/components/clients/logo-cloud";
import { Feature as OurValuesFeature } from "@/components/our values/feature-section-with-bento-grid";
import { Footer } from "@/components/footer/footer";

export default function Home() {
  const timelineData = [
    { title: "2020", content: <p>Started the journey.</p> },
    { title: "2021", content: <p>First major milestone.</p> },
    { title: "2022", content: <p>Expanded the team.</p> },
    { title: "2023", content: <p>Launched new features.</p> },
  ];

  return (
    <div>
      <Navbar />
      <HeroAnimated>
        {/* Hero content goes here */}
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold text-white">Welcome to 21st.dev</h1>
          <p className="mt-4 text-xl text-gray-300">Your full-stack web development partner.</p>
        </div>
      </HeroAnimated>
      <AboutFeatureWithImage />
      <ScrollStack>
        <ScrollStackItem>
          <div className="h-[100vh] flex items-center justify-center bg-gray-100">
            <h2 className="text-4xl">Scroll Stack Item 1</h2>
          </div>
        </ScrollStackItem>
        <ScrollStackItem>
          <div className="h-[100vh] flex items-center justify-center bg-gray-200">
            <h2 className="text-4xl">Scroll Stack Item 2</h2>
          </div>
        </ScrollStackItem>
        <ScrollStackItem>
          <div className="h-[100vh] flex items-center justify-center bg-gray-300">
            <h2 className="text-4xl">Scroll Stack Item 3</h2>
          </div>
        </ScrollStackItem>
      </ScrollStack>
      <Timeline data={timelineData} />
      <LogoCloud />
      <OurValuesFeature />
      <Footer logoSrc="/next.svg" />
    </div>
  );
}
