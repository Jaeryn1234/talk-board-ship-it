"use client";

import { useContext, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { talkSchema, TalkInput } from "@/schemas/talk";
import { Talk } from "@/data/talks";
import { AuthContext } from "@/components/AuthProvider";

interface TalkFormProps {
  onAdded: (talk: Talk) => void;
}

const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const TalkForm = ({ onAdded }: TalkFormProps) => {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TalkInput>({
    resolver: zodResolver(talkSchema),
    defaultValues: {
      name: "",
      title: "",
      abstract: "",
    },
  });

  const onSubmit: SubmitHandler<TalkInput> = async (data) => {
    setServerError("");

    if (!session) {
      return;
    }

    const response = await fetch("/api/talks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + session.access_token,
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const created: Talk = await response.json();
      onAdded(created);
      reset();
    } else {
      setServerError("The server refused it (" + response.status + ").");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl border border-slate-200 p-6"
    >
      <div className="mb-4">
        <label className={labelClass}>Your name</label>
        <input {...register("name")} className={fieldClass} />
        {errors.name && <p className={errorClass}>{errors.name.message}</p>}
      </div>

      <div className="mb-4">
        <label className={labelClass}>Title</label>
        <input {...register("title")} className={fieldClass} />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      <div className="mb-4">
        <label className={labelClass}>Abstract</label>
        <textarea {...register("abstract")} rows={4} className={fieldClass} />
        {errors.abstract && <p className={errorClass}>{errors.abstract.message}</p>}
      </div>

      <p className="text-sm text-rose-700 mb-2">{serverError}</p>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
      >
        Submit talk
      </button>
    </form>
  );
};

export default TalkForm;
