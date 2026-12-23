import Hero from "@/components/home/hero";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden">
      <Navbar />
      <Hero />
      <section className="relative min-h-screen w-full bg-background">
        

        {/* Next component */}
      </section>
    </main>
  );
}