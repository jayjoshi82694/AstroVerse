import { supabase } from "./supabase";

export type BookProgress = {
  chapter_slug: string;
  page_index: number;
  completion_percent: number;
  updated_at?: string;
};

export async function getBookProgress(userId: string) {
  const { data, error } = await supabase
    .from("book_progress")
    .select("chapter_slug,page_index,completion_percent,updated_at")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data as BookProgress | null;
}

export async function saveBookProgress(userId: string, progress: BookProgress) {
  const { error } = await supabase.from("book_progress").upsert(
    { user_id: userId, ...progress },
    { onConflict: "user_id" },
  );
  if (error) throw error;
}

export async function getBookBookmarks(userId: string) {
  const { data, error } = await supabase
    .from("book_bookmarks")
    .select("chapter_slug,page_index")
    .eq("user_id", userId);
  if (error) throw error;
  return data ?? [];
}

export async function toggleBookBookmark(userId: string, chapterSlug: string, pageIndex: number, active: boolean) {
  const query = supabase.from("book_bookmarks");
  const { error } = active
    ? await query.insert({ user_id: userId, chapter_slug: chapterSlug, page_index: pageIndex })
    : await query.delete().eq("user_id", userId).eq("chapter_slug", chapterSlug).eq("page_index", pageIndex);
  if (error) throw error;
}

export async function getDashboardSummary(userId: string) {
  const [scores, progress, bookmarks, research] = await Promise.all([
    supabase.from("quiz_scores").select("score,max_score", { count: "exact" }).eq("user_id", userId),
    supabase.from("learning_progress").select("completed").eq("user_id", userId),
    supabase.from("book_bookmarks").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("saved_research").select("id", { count: "exact", head: true }).eq("user_id", userId),
  ]);
  const error = scores.error || progress.error || bookmarks.error || research.error;
  if (error) throw error;
  return {
    quizzes: scores.count ?? scores.data?.length ?? 0,
    averageScore: scores.data?.length
      ? Math.round(scores.data.reduce((sum, row) => sum + (row.score / row.max_score) * 100, 0) / scores.data.length)
      : 0,
    completedModules: progress.data?.filter((row) => row.completed).length ?? 0,
    bookmarks: bookmarks.count ?? 0,
    research: research.count ?? 0,
  };
}

export async function getLearningProgress(userId: string) {
  const { data, error } = await supabase
    .from("learning_progress")
    .select("module_slug")
    .eq("user_id", userId)
    .eq("completed", true);
  if (error) throw error;
  return data.map((row) => row.module_slug);
}

export async function completeLearningModule(userId: string, moduleSlug: string) {
  const { error: progressError } = await supabase.from("learning_progress").upsert(
    { user_id: userId, module_slug: moduleSlug, completed: true, percent: 100, updated_at: new Date().toISOString() },
    { onConflict: "user_id,module_slug" },
  );
  if (progressError) throw progressError;
  const { error: scoreError } = await supabase.from("quiz_scores").insert({
    user_id: userId,
    quiz_slug: `academy-${moduleSlug}`,
    score: 1,
    max_score: 1,
  });
  if (scoreError) throw scoreError;
}
