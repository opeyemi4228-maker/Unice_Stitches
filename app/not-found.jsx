import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-page flex flex-col items-center py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-5xl">This page has moved on</h1>
        <p className="mt-4 text-sm text-ink/70">The piece or page you were looking for isn&apos;t here.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/shop" className="btn-dark">Shop new in</Link>
          <Link href="/" className="btn-outline">Home</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
