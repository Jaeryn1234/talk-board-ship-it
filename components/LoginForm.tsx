"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/schemas/login";
import { supabase } from "@/lib/supabase";
import { AuthContext } from "@/components/AuthProvider";

const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const LoginForm = () => {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
      setServerError(error.message);
    }
  };

  const onSignUp: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signUp(data);

    if (error) {
      setServerError(error.message);
    }
  };

  if (session) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <p className="text-slate-700 mb-4">You are logged in as {session.user.email}.</p>
        <Link href="/" className="font-semibold text-blue-700">
          Back to the talks
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onLogIn)}
      className="bg-white rounded-xl border border-slate-200 p-6"
    >
      <div className="mb-4">
        <label className={labelClass}>Email</label>
        <input {...register("email")} className={fieldClass} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <label className={labelClass}>Password</label>
        <input type="password" {...register("password")} className={fieldClass} />
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>

      <p className="text-sm text-rose-700 mb-2">{serverError}</p>

      <div className="flex gap-3 mt-2">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 cursor-pointer"
        >
          Log in
        </button>
        <button
          type="button"
          onClick={handleSubmit(onSignUp)}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Sign up
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
