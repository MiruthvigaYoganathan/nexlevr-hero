import Navbar from "@/components/Navbar";
import HeroVideo from "@/components/HeroVideo";

export default function Home() {
  return (
    <main id="top" className="flex min-h-screen flex-col">
      <Navbar />
      <HeroVideo />
    </main>
  );
}
