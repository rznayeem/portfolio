import { Header } from "@/components/layout/Header";
import { StatusIndicator } from "@/components/layout/StatusIndicator";
import { Hero } from "@/components/sections/hero/Hero";
import { Stack } from "@/components/sections/stack/Stack";
import { Work } from "@/components/sections/work/Work";
import { Experience } from "@/components/sections/experience/Experience";
import { About } from "@/components/sections/about/About";
import { Process } from "@/components/sections/process/Process";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <StatusIndicator />
      <Hero />
      <Stack />
      <Work />
      <Experience />
      <About />
      <Process />
      <Footer />
    </main>
  );
}
