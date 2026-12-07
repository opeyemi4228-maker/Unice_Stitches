"use client";
import Image from "next/image";
import Link from "next/link";
import { SignOutButton } from "@clerk/nextjs";

export default function SellerNavbar() {
  return (
    <header className="flex items-center justify-between border-b border-ink/10 bg-white px-4 py-3 md:px-8">
      <div className="flex items-center gap-4">
        <Link href="/" aria-label="Back to store">
          <Image src="/images/brand/logo.png" alt="Unice Stitches" width={444} height={200} className="h-9 w-auto" />
        </Link>
        <span className="hidden border-l border-ink/15 pl-4 text-[11px] font-semibold uppercase tracking-label text-stone sm:block">
          Studio
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/" className="hidden text-xs link-underline sm:inline">View store</Link>
        <SignOutButton redirectUrl="/">
          <button type="button" className="btn-dark px-5 py-2">Sign out</button>
        </SignOutButton>
      </div>
    </header>
  );
}
