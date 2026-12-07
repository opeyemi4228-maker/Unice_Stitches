import { SignUp } from "@clerk/nextjs";

export const metadata = { title: "Create an account", robots: { index: false } };

export default function SignUpPage() {
  return <SignUp />;
}
