"use client";

import { type FormEvent, useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase-browser";

export function LoginForm({ allowedDomain, isConfigured }: { allowedDomain?: string; isConfigured: boolean }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isConfigured) {
      setMessage("Supabase URL과 anon key를 .env.local에 먼저 입력해 주세요.");
      return;
    }

    setPending(true);
    setMessage("");

    const normalizedEmail = email.trim().toLowerCase();
    if (allowedDomain && !normalizedEmail.endsWith(`@${allowedDomain}`)) {
      setPending(false);
      setMessage(`${allowedDomain} 학교 이메일로 로그인해 주세요.`);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });

    setPending(false);
    setMessage(error ? error.message : "로그인 링크를 이메일로 보냈습니다.");
  }

  return (
    <form className="form-panel" onSubmit={onSubmit}>
      <label>
        학교 이메일
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={allowedDomain ? `name@${allowedDomain}` : "name@o.cnu.ac.kr"}
        />
      </label>
      <button className="button primary" disabled={pending || !isConfigured} type="submit">
        {pending ? "전송 중" : "로그인 링크 받기"}
      </button>
      {message ? <p className="form-message">{message}</p> : null}
    </form>
  );
}
