import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image
          src="/images/hero/velvet-portrait.jpg"
          alt="A woman in a black velvet gown"
          fill
          priority
          sizes="50vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <p className="absolute bottom-10 left-10 max-w-sm font-display text-3xl leading-snug text-white">
          Tailored for the moments you remember.
        </p>
      </div>
      <div className="flex flex-col items-center justify-center gap-10 px-5 py-12">
        <Link href="/" aria-label={`${site.name} home`}>
          <Image src="/images/brand/logo.png" alt={site.name} width={444} height={200} priority className="h-12 w-auto" />
        </Link>
        {children}
        <Link href="/" className="text-xs text-stone link-underline">Back to the store</Link>
      </div>
    </div>
  );
}
