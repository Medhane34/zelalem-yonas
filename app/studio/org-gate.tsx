"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";

/**
 * Shown to a signed-in user who has no active organization yet. The Studio is
 * scoped to an organization so access can be granted/revoked per law-firm team.
 */
export function StudioOrgGate() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <h1 className="text-xl font-semibold">Select an organization</h1>
        <p className="text-sm text-default-500">
          The content studio is only available inside an organization. Choose one
          below to continue.
        </p>
        <OrganizationSwitcher
          afterSelectOrganizationUrl="/studio"
          hidePersonal
        />
        <UserButton />
      </div>
    </div>
  );
}
