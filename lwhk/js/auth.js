import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const configured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  SUPABASE_PUBLISHABLE_KEY &&
  !SUPABASE_PUBLISHABLE_KEY.includes("YOUR_");

const supabase = configured
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

const message = document.querySelector("#auth-message");
const loginForm = document.querySelector("#login-form");
const signOutButton = document.querySelector("#sign-out");

if (!configured && message) {
  message.textContent = "Authentication setup is pending. No account or private data is connected yet.";
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabase) return;
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    message.textContent = "Signing in…";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      message.textContent = "Sign-in failed. Check your details or invitation.";
      return;
    }
    window.location.href = "./dashboard.html";
  });
}

if (window.location.pathname.endsWith("/dashboard.html")) {
  if (!supabase) {
    window.location.replace("./login.html");
  } else {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error || !session) {
      window.location.replace("./login.html");
    }
  }
}

if (signOutButton) {
  signOutButton.addEventListener("click", async () => {
    if (supabase) await supabase.auth.signOut();
    window.location.href = "./login.html";
  });
}