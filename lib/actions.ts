"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "./supabase";
import { isAllowedStudent } from "./auth";
import type { ActionState } from "./types";

function readProjectForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const service_url = String(formData.get("service_url") ?? "").trim();

  if (!title || !description || !service_url) {
    return { error: "제목, 설명, 링크를 모두 입력해 주세요." };
  }

  try {
    const url = new URL(service_url);
    if (!["http:", "https:"].includes(url.protocol)) {
      return { error: "링크는 http 또는 https 주소여야 합니다." };
    }
  } catch {
    return { error: "올바른 외부 서비스 링크를 입력해 주세요." };
  }

  return { title, description, service_url };
}

async function requireStudent() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/login");
  }

  if (!isAllowedStudent(data.user)) {
    return { supabase, user: data.user, error: "학교 이메일 계정으로만 업로드할 수 있습니다." };
  }

  return { supabase, user: data.user };
}

export async function createProject(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const auth = await requireStudent();
  if (auth.error) {
    return { message: auth.error };
  }

  const values = readProjectForm(formData);
  if ("error" in values) {
    return { message: values.error };
  }

  const { error } = await auth.supabase.from("projects").insert({
    ...values,
    owner_id: auth.user.id,
    owner_email: auth.user.email
  });

  if (error) {
    return { message: error.message };
  }

  revalidatePath("/");
  redirect("/");
}

export async function updateProject(id: string, _prevState: ActionState, formData: FormData): Promise<ActionState> {
  const auth = await requireStudent();
  if (auth.error) {
    return { message: auth.error };
  }

  const values = readProjectForm(formData);
  if ("error" in values) {
    return { message: values.error };
  }

  const { error } = await auth.supabase.from("projects").update(values).eq("id", id).eq("owner_id", auth.user.id);

  if (error) {
    return { message: error.message };
  }

  revalidatePath("/");
  revalidatePath(`/projects/${id}/edit`);
  redirect("/");
}

export async function deleteProject(id: string) {
  const auth = await requireStudent();
  if (auth.error) {
    redirect("/");
  }

  await auth.supabase.from("projects").delete().eq("id", id).eq("owner_id", auth.user.id);
  revalidatePath("/");
  redirect("/");
}
