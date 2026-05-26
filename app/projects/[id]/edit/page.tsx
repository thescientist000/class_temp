import { notFound, redirect } from "next/navigation";
import { updateProject } from "@/lib/actions";
import { ProjectForm } from "@/components/ProjectForm";
import { getProject } from "@/lib/projects";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  if (!hasSupabaseEnv()) {
    redirect("/login");
  }

  const { id } = await params;
  const { project } = await getProject(id);

  if (!project) {
    notFound();
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/login");
  }

  if (data.user.id !== project.owner_id) {
    redirect("/");
  }

  return (
    <main className="center-shell">
      <section className="intro-panel">
        <p className="eyebrow">과제 수정</p>
        <h1>카드 정보를 업데이트합니다.</h1>
        <p>본인이 업로드한 카드만 수정할 수 있습니다.</p>
      </section>
      <ProjectForm action={updateProject.bind(null, id)} project={project} submitLabel="수정 완료" />
    </main>
  );
}
