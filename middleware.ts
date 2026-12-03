import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;

  // Clerk's own sign-in/sign-up pages must stay reachable while signed out.
  if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")) {
    return;
  }

  // The embedded Studio is admin-only: signed-out visitors are redirected to
  // /sign-in by auth.protect() and never reach Sanity.
  if (pathname.startsWith("/studio")) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
