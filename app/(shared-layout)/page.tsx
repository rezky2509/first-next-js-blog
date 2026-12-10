import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Home from the index page</h1>
      {/* Navigating to different page without hard refresh. Only applicable for CSR */}
      {/* <Link className="text-blue-500 underline" href="/contact">Contact</Link> */}
      <br />
      {/* Navigating to different page with hard refresh. Only applicable for CSR */}
      {/* <Link href="/blog" className="text-blue-500 underline">Blog</Link> */}
    </div>
  );
}
