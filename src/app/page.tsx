import { Header } from "@/components/layout/Header";
import { StatusIndicator } from "@/components/layout/StatusIndicator";
import { Hero } from "@/components/sections/Hero";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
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
