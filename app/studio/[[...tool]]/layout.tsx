import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { StudioOrgGate } from "../org-gate";

export const dynamic = "force-dynamic";

export { metadata, viewport } from "next-sanity/studio";

export default async function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId, orgId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=/studio");
  }

  if (!orgId) {
    return <StudioOrgGate />;
  }

  return children;
}
