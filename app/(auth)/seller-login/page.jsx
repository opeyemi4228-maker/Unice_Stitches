import { redirect } from "next/navigation";
import { hasStudioSession } from "@/lib/sellerAuth";
import StudioLoginForm from "./StudioLoginForm";

export const metadata = { title: "Studio sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function StudioLoginPage() {
  if (await hasStudioSession()) redirect("/seller");
  return <StudioLoginForm />;
}
