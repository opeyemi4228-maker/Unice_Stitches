import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return <SignIn />;
}
