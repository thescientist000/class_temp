import Link from "next/link";
import { redirect } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/projects";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase";

type HomePageProps = {
  searchParams?: Promise<{
    code?: string;
    next?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  if (params?.code) {
    const callbackUrl = new URL("/auth/callback", "http://localhost");
    callbackUrl.searchParams.set("code", params.code);

    if (params.next) {
      callbackUrl.searchParams.set("next", params.next);
    }

    redirect(`${callbackUrl.pathname}${callbackUrl.search}`);
  }

  const { projects, error } = await getProjects();
  const currentUser = hasSupabaseEnv() ? (await (await createServerSupabaseClient()).auth.getUser()).data.user : null;

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">농업 서비스 과제 공유</p>
          <h1>학생들이 만든 농업 서비스를 한눈에 모아봅니다.</h1>
          <p className="hero-copy">로그인한 학생은 과제를 업로드하고, 외부 방문자는 로그인 없이 서비스 카드를 열람할 수 있습니다.</p>
        </div>
        <Link className="button primary hero-button" href="/new">
          과제 업로드
        </Link>
      </section>

      {error ? <p className="notice">{error}</p> : null}

      {projects.length ? (
        <section className="project-grid" aria-label="과제 목록">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} canManage={currentUser?.id === project.owner_id} />
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2>아직 등록된 과제가 없습니다.</h2>
          <p>첫 번째 농업 서비스를 공유해 보세요.</p>
        </section>
      )}
    </main>
  );
}
