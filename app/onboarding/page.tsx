import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-lg text-center space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome to TaskTacklr
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Stop forgetting. Start finishing.
          </p>
        </div>

        <div className="space-y-4 text-left bg-white dark:bg-gray-950 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">
            Here&apos;s how it works:
          </h2>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex gap-3">
              <span className="font-medium text-blue-600 dark:text-blue-400 shrink-0">1.</span>
              <span>Create tasks with priorities — high, medium, low</span>
            </li>
            <li className="flex gap-3">
              <span className="font-medium text-blue-600 dark:text-blue-400 shrink-0">2.</span>
              <span>Reminders escalate when you don&apos;t act</span>
            </li>
            <li className="flex gap-3">
              <span className="font-medium text-blue-600 dark:text-blue-400 shrink-0">3.</span>
              <span>Check in with your mood — we adjust pressure accordingly</span>
            </li>
            <li className="flex gap-3">
              <span className="font-medium text-blue-600 dark:text-blue-400 shrink-0">4.</span>
              <span>Earn coins, avoid penalties, and get weekly reports</span>
            </li>
          </ul>
        </div>

        <Link
          href="/dashboard"
          className="inline-block w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 text-center"
        >
          Go to dashboard
        </Link>
      </div>
    </main>
  );
}
