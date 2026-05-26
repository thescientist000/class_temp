import Link from "next/link";
import type { Project } from "@/lib/types";
import { deleteProject } from "@/lib/actions";

export function ProjectCard({ project, canManage }: { project: Project; canManage: boolean }) {
  const deleteAction = deleteProject.bind(null, project.id);

  return (
    <article className="project-card">
      <a className="project-main" href={project.service_url} target="_blank" rel="noreferrer">
        <p className="project-owner">{project.owner_email}</p>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <span className="visit-link">서비스 보기</span>
      </a>
      {canManage ? (
        <div className="card-actions">
          <Link className="button small" href={`/projects/${project.id}/edit`}>
            수정
          </Link>
          <form action={deleteAction}>
            <button className="button small danger" type="submit">
              삭제
            </button>
          </form>
        </div>
      ) : null}
    </article>
  );
}
