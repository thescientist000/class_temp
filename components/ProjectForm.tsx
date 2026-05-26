"use client";

import { useActionState } from "react";
import type { Project, ActionState } from "@/lib/types";

type ProjectFormProps = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  project?: Project;
  submitLabel: string;
};

export function ProjectForm({ action, project, submitLabel }: ProjectFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="form-panel wide">
      <label>
        제목
        <input name="title" required maxLength={80} defaultValue={project?.title ?? ""} placeholder="예: 스마트 관수 추천 서비스" />
      </label>
      <label>
        설명
        <textarea
          name="description"
          required
          maxLength={500}
          defaultValue={project?.description ?? ""}
          placeholder="서비스가 해결하는 농업 문제와 주요 기능을 적어 주세요."
          rows={7}
        />
      </label>
      <label>
        외부 서비스 링크
        <input name="service_url" required type="url" defaultValue={project?.service_url ?? ""} placeholder="https://..." />
      </label>
      <button className="button primary" disabled={pending} type="submit">
        {pending ? "저장 중" : submitLabel}
      </button>
      {state.message ? <p className="form-message error">{state.message}</p> : null}
    </form>
  );
}
