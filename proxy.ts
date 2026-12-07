import { NextResponse } from "next/server";
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Old capitalised URLs that differ from the new ones only by case.
const LEGACY_PATHS: Record<string, string> = { "/About": "/about", "/Privacy": "/privacy" };

const isProtectedRoute = createRouteMatcher(["/my-orders(.*)", "/add-address(.*)", "/seller(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const legacy = LEGACY_PATHS[req.nextUrl.pathname];
  if (legacy) return NextResponse.redirect(new URL(legacy, req.url), 308);
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
