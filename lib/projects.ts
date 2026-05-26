import { unstable_noStore as noStore } from "next/cache";
import { createServerSupabaseClient, hasSupabaseEnv } from "./supabase";
import type { Project } from "./types";

export async function getProjects() {
  noStore();

  if (!hasSupabaseEnv()) {
    return { projects: [] as Project[], error: "Supabase 환경 변수가 아직 설정되지 않았습니다." };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    projects: (data ?? []) as Project[],
    error: error?.message
  };
}

export async function getProject(id: string) {
  noStore();

  if (!hasSupabaseEnv()) {
    return { project: null as Project | null, error: "Supabase 환경 변수가 아직 설정되지 않았습니다." };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();

  return {
    project: (data ?? null) as Project | null,
    error: error?.message
  };
}
