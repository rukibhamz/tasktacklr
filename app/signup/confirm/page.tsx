import Link from "next/link";

export default function SignUpConfirmPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md text-center space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Check your email</h1>
        <p className="text-gray-600 dark:text-gray-400">
          We&apos;ve sent you a confirmation link. Click it to verify your
          account and finish signing up.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Didn&apos;t get it? Check your spam folder, or{" "}
          <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
            try again
          </Link>
          .
        </p>
        <Link
          href="/login"
          className="inline-block text-sm font-medium text-blue-600 hover:text-blue-500"
        >
          ← Back to sign in
        </Link>
      </div>
    </main>
  );
}
