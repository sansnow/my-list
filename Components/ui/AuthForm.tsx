"use client"

import { createClient } from "@/lib/supabase/client";
import { SubmitEvent, useState } from "react"
import Link from "next/link";

const AuthForm = ({
  method
}: { method: "login" | "signup" }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = method === "login";

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    const supabase = createClient();

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.assign("/dashboard");
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        })

        if (error) throw error;

        if (data.session) {
          window.location.assign("/dashboard");
        } else {
          setMessage("Check your email to verify your account.");
        }
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      
      <form
        onSubmit={handleSubmit}
        className=""
        action="">
        <h1>
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@real.email"
            autoComplete="email"
            required
          />
        </label>


        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="your super secrete password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            minLength={isLogin ? undefined : 8}
            required
          />
        </label>


        <button 
          type="submit"
          disabled={loading}

        >
          {
            loading ?
              "Please wait..."
              : isLogin
                ? "log in" : "Create account"
          }
        </button>


        {
          error && (
            <p>{error}</p>
          )
        }

        {message && (
          <p>{message}</p>
        )}

        <p>
          {isLogin ? "Don't have an account ?" : "Already registered?"}

          <Link 
            href={isLogin ? "/signup" : "/login"}
          >
            {isLogin ? "Sing up" : "Log in"}

          </Link>
        </p>
      </form>

    </main>
  )
}

export default AuthForm
