"use client";

import { useActionState } from "react";
import { submitForm } from "@/src/actions";
import { SubmitButton } from "@/src/components/submitButton"; // We'll create this next

const initialState = { message: "", errors: {} };

export default function Home() {
  const [state, formAction] = useActionState(submitForm, initialState);

  if (state?.success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-green-50 text-green-800 p-8 rounded-xl shadow-sm border border-green-200 text-center max-w-md w-full">
          <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
          <p>{state.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-purple-800 text-center mb-6">
          She Can Foundation
        </h2>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition"
              placeholder="Your Name"
            />
            {state?.errors?.name && (
              <p className="text-red-500 text-sm mt-1">
                {state.errors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition"
              placeholder="you@example.com"
            />
            {state?.errors?.email && (
              <p className="text-red-500 text-sm mt-1">
                {state.errors.email[0]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              className="w-full p-3 border rounded-lg text-black focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition"
              placeholder="How can we help?"
            ></textarea>
            {state?.errors?.message && (
              <p className="text-red-500 text-sm mt-1">
                {state.errors.message[0]}
              </p>
            )}
          </div>

          <SubmitButton label="Submit Application" />
        </form>
      </div>
    </div>
  );
}
