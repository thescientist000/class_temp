import { LoginForm } from "@/components/LoginForm";
import { allowedEmailDomain } from "@/lib/auth";
import { hasSupabaseEnv } from "@/lib/supabase";

export default function LoginPage() {
  return (
    <main className="center-shell">
      <section className="intro-panel">
        <p className="eyebrow">학생 로그인</p>
        <h1>학교 이메일로 로그인하세요.</h1>
        <p>과제 업로드와 본인 카드 수정/삭제는 학생 계정으로 로그인한 뒤 사용할 수 있습니다.</p>
      </section>
      {!hasSupabaseEnv() ? <p className="notice">Supabase 환경 변수를 입력하면 로그인을 사용할 수 있습니다.</p> : null}
      <LoginForm allowedDomain={allowedEmailDomain} isConfigured={hasSupabaseEnv()} />
    </main>
  );
}
