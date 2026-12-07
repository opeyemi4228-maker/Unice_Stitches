import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import SellerNavbar from "@/components/seller/Navbar";
import SellerSidebar from "@/components/seller/Sidebar";

export const metadata = { title: "Studio", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function SellerLayout({ children }) {
  const user = await currentUser();
  if (!user) redirect("/sign-in?redirect_url=/seller");

  if (user.publicMetadata?.role !== "seller") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-4xl">Studio access only</h1>
        <p className="max-w-sm text-sm text-ink/70">
          This area is for the Unice Stitches team. If you should have access, ask an administrator to grant you the
          seller role.
        </p>
        <Link href="/" className="btn-dark mt-2">Back to the store</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <SellerNavbar />
      <div className="flex min-h-[calc(100vh-61px)]">
        <SellerSidebar />
        <main className="min-w-0 flex-1 p-4 md:p-10">{children}</main>
      </div>
    </div>
  );
}
