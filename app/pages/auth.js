"use client"; // only needed in App Router

import { supabase } from "@/lib/supabaseClient";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";

export default function AuthPage() {
  return (
    <div style={{ maxWidth: "420px", margin: "50px auto" }}>
      <h1>Login / Signup</h1>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={["google", "github"]} // you can allow social login too
      />
    </div>
  );
}
