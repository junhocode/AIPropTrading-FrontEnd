"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import DefaultLayout from "@/components/Layouts/Default";

export default function SignInPage() {
  return (
    <DefaultLayout hideHeader>
      <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-brand/15 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="absolute top-8 left-8">
          <Button
            variant="ghost"
            asChild
            className="hover:bg-transparent hover:text-brand transition-colors"
          >
            <Link href="/" className="flex items-center gap-2">
              ← Back to Home
            </Link>
          </Button>
        </div>
        <div className="w-full max-w-md space-y-6 bg-card/50 backdrop-blur-sm p-8 rounded-2xl ring-1 ring-border/50">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
              Sign in to your account
            </h2>
          </div>
          <div className="mt-8 space-y-6">
            <div className="rounded-md shadow-sm space-y-4">
              <div>
                <label htmlFor="email-address" className="sr-only">
                  Email address
                </label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="relative block w-full rounded-md border-0 py-2.5 px-3 text-foreground bg-background ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:z-10 focus:ring-2 focus:ring-brand sm:text-sm sm:leading-6 outline-none transition-all"
                  placeholder="Email address"
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="relative block w-full rounded-md border-0 py-2.5 px-3 text-foreground bg-background ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:z-10 focus:ring-2 focus:ring-brand sm:text-sm sm:leading-6 outline-none transition-all"
                  placeholder="Password"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-border text-brand focus:ring-brand bg-background"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-foreground"
                >
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <Link
                  href="#"
                  className="font-medium text-brand hover:text-brand-600 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
            </div>
            <div>
              <Button
                variant="primary"
                className="w-full flex justify-center py-2.5 hover:brightness-110 transition-all"
              >
                Sign in
              </Button>
            </div>
            <div className="relative mt-6">
              <div
                className="absolute inset-0 flex items-center"
                aria-hidden="true"
              >
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <div>
              <Button
                variant="outline"
                className="w-full hover:bg-transparent hover:text-foreground hover:ring-2 hover:ring-border transition-all"
              >
                <svg
                  className="h-5 w-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.333.533 12S5.867 24 12.48 24c3.44 0 6.013-1.133 8.053-3.24 2.107-2.187 2.76-5.813 2.053-7.84H12.48z" />
                </svg>
                Sign in with Google
              </Button>
            </div>
          </div>
        </div>
        <div className="text-sm justify-center items-center pt-6">
          <Link
            href="#"
            className="font-medium text-brand hover:text-brand-600 hover:underline"
          >
            Create a placeHolder account
          </Link>
        </div>
      </div>
    </DefaultLayout>
  );
}
