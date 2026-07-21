/**
 * TaskTacklr shared types (aligned with PRD §4 and Supabase schema)
 */

export type SubscriptionTier = "free" | "paid";

export type TaskStatus = "active" | "completed" | "deleted";

export type Mood = "energized" | "okay" | "struggling";

export type CoinTransactionType =
  | "subscription"
  | "topup"
  | "penalty"
  | "spend"
  | "refund";

export interface Profile {
  id: string;
  email: string | null;
  subscription_tier: SubscriptionTier;
  coin_balance: number;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  url: string | null;
  priority: number; // 1-10
  due_date: string; // ISO date
  notes: string | null;
  status: TaskStatus;
  times_reminded: number;
  coins_lost: number;
  created_at: string;
  updated_at: string;
}

export interface MoodCheckin {
  id: string;
  user_id: string;
  date: string; // ISO date
  mood: Mood;
  created_at: string;
}

export interface CoinTransaction {
  id: string;
  user_id: string;
  amount: number; // negative for deductions
  type: CoinTransactionType;
  reason: string | null;
  task_id: string | null;
  created_at: string;
}

export interface WeeklyReport {
  id: string;
  user_id: string;
  week_start: string;
  tasks_committed: number;
  tasks_completed: number;
  follow_through_rate: number | null;
  coins_lost: number;
  report_sent_at: string | null;
  created_at: string;
}

/** Priority bands for UI and reminder logic (PRD §4.1, §4.3) */
export const PRIORITY_HIGH = 8;
export const PRIORITY_LOW_CEIL = 4;

export function getPriorityBand(priority: number): "high" | "medium" | "low" {
  if (priority >= PRIORITY_HIGH) return "high";
  if (priority >= 5 && priority <= 7) return "medium";
  return "low";
}
