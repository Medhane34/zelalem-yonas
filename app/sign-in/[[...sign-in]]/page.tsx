import { SignIn } from "@clerk/nextjs";

export const metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <SignIn
        signUpUrl="/sign-up"
        forceRedirectUrl="/studio"
        fallbackRedirectUrl="/studio"
      />
    </div>
  );
}
