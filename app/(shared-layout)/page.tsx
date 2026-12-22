import { CapabilitiesBento } from "@/components/web/Capabilities";
import { HeroSection } from "@/components/web/HeroSection";
import { StackArchitecture } from "@/components/web/StackArchitecture";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL('https://nextnoob.polahjak.web.id'), // Resolves relative OG image URLs
  title: {
    default: 'Next Noob',
    template: '%s | My App', // Child pages become "About | My App"
  },
  icons:{
    icon:'/public/nextnoob.png'
  },
  description: 'The most noob thing that i did. Lolz',
  openGraph: {
    title: 'Next Noob',
    description: 'The most noob thing that i did. Lolz',
    url: 'https://nextnoob.polahjak.web.id/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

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
