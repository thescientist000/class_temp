import { redirect } from "next/navigation";
import { ProjectForm } from "@/components/ProjectForm";
import { createProject } from "@/lib/actions";
import { isAllowedStudent } from "@/lib/auth";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase";

export default async function NewProjectPage() {
  if (!hasSupabaseEnv()) {
    redirect("/login");
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <main className="center-shell">
      <section className="intro-panel">
        <p className="eyebrow">새 과제</p>
        <h1>농업 서비스 링크를 공유하세요.</h1>
        <p>{isAllowedStudent(data.user) ? "카드에 표시될 제목, 설명, 외부 링크를 입력합니다." : "학교 이메일 계정으로만 업로드할 수 있습니다."}</p>
      </section>
      {isAllowedStudent(data.user) ? <ProjectForm action={createProject} submitLabel="업로드" /> : null}
    </main>
  );
}
