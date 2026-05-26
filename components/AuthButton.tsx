import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase";

async function signOut() {
  "use server";

  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function AuthButton() {
  if (!hasSupabaseEnv()) {
    return <span className="status-pill">환경 설정 필요</span>;
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    return (
      <Link className="button ghost" href="/login">
        로그인
      </Link>
    );
  }

  return (
    <form action={signOut} className="auth-row">
      <span className="user-email">{data.user.email}</span>
      <button className="button ghost" type="submit">
        로그아웃
      </button>
    </form>
  );
}
