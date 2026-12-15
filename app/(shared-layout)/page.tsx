import { CapabilitiesBento } from "@/components/web/Capabilities";
import { HeroSection } from "@/components/web/HeroSection";
import { StackArchitecture } from "@/components/web/StackArchitecture";

export default function Home() {
  return (
    <div>
      {/* Navigating to different page without hard refresh. Only applicable for CSR */}
      {/* <Link className="text-blue-500 underline" href="/contact">Contact</Link> */}
      <br />
      {/* Navigating to different page with hard refresh. Only applicable for CSR */}
      {/* <Link href="/blog" className="text-blue-500 underline">Blog</Link> */}
    <HeroSection />
    <CapabilitiesBento/>
    <StackArchitecture/>
    </div>
  );
}
