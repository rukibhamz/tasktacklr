import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-4xl font-bold tracking-tight text-center">
        TaskTacklr
      </h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400 text-center max-w-md">
        Stop forgetting. Start finishing.
      </p>
      <p className="mt-6 text-sm text-gray-500 dark:text-gray-500 text-center max-w-lg">
        AI-powered accountability: escalating reminders, coin stakes, and
        mood-aware pressure so you actually complete what you save.
      </p>
      <div className="mt-10 flex gap-4">
        <Link
          href="/login"
          className="rounded-md bg-gray-900 dark:bg-gray-100 px-4 py-2 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200"
        >
          Sign in
        </Link>
        <Link
          href="/signup"
          className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Sign up
        </Link>
      </div>
    </main>
  );
}
