"use client"

import { createClient } from "@/lib/supabase/client";
import { SubmitEvent, useState } from "react"
import Link from "next/link";
import { Mail } from "lucide-react";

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
    <main className="w-screen h-screen bg-background flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-y-3 items-center h-2/3 w-1/3 bg-card rounded border border-border p-3"
        action="">

        <h1 className="text-2xl font-bold">
          {isLogin ? "Welcome back!" : "Create your account"}
        </h1>

        <label className="mt-10 flex flex-col gap-y-1 ">
          <h3 className="">Email Address </h3>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            className="border border-border rounded w-full p-2"
            required
          />
        </label>


        <label className="flex flex-col gap-y-1 ">
          <h3 className="">Password </h3>
          <input
            type="password"
            className="border border-border rounded w-full p-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="super secrete password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            minLength={isLogin ? undefined : 8}
            required
          />
        </label>


        <button
          type="submit"
          disabled={loading}
          className="bg-secondary cursor-pointer rounded px-5 py-3 font-bold"
        >
          {
            loading ?
              "Please wait..."
              : isLogin
                ? "Log in" : "Create account"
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

        <p className="mt-auto flex gap-2 text-lg">
          <h2> {isLogin ? "Don't have an account ?" : "Already registered?"}</h2>

          <Link
            href={isLogin ? "/signup" : "/login"}
          >
            {isLogin ? <span className="underline text-accent">sign up</span> : <span className="underline text-accent">log in</span>}

          </Link>
        </p>
      </form>

    </main>
  )
}

export default AuthForm
