import LoginForm from "@/components/common/login/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your Edutics account to access your courses, tickets, and profile.",
};


export default function LoginPage() {
  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-neutral-100 via-[#5b3aee33] to-neutral-100 flex items-center justify-center px-4 py-[120px] xl:py-[80px] md:py-[60px]">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-neutral-900 tracking-tight">
                Welcome back
              </h1>
              <p className="mt-1 text-sm text-neutral-400">
                Please enter your details to sign in.
              </p>
            </div>
            <LoginForm />
          </div>
        </div>
      </main>
    </>
  );
}
