import { redirect } from "next/navigation";
import { hasStudioSession } from "@/lib/sellerAuth";
import SellerNavbar from "@/components/seller/Navbar";
import SellerSidebar from "@/components/seller/Sidebar";

export const metadata = { title: "Studio", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function SellerLayout({ children }) {
  if (!(await hasStudioSession())) redirect("/seller-login");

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
