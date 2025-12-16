"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import firebase from "firebase/compat/app";
import { clientConfig } from "@/firebase/config";
import { LOGIN } from "@/app/common/constant";
import { manageError } from "@/function/manageError";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  firebase.initializeApp(clientConfig);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const auth = getAuth();
      const credential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const idToken = await credential.user.getIdToken();

      await fetch("/api/login", {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });
      router.push("/");
    } catch (error) {
      manageError(error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray50">
      <div className="p-8 rounded-[8px] w-96  bg-white shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
        <form className="flex flex-col gap-3" action="" onSubmit={handleSubmit}>
          <h2 className="text-[20px] text-black font-semibold text-center mb-6">
            {LOGIN.SIGN_IN}
          </h2>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-[8px] bg-gray50 border-[1px] border-gray100 text-gray600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-[8px] bg-gray50 border-[1px] border-gray100 text-gray600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-[8px] text-white font-semibold">
            {LOGIN.SIGN_IN}
          </button>
        </form>
      </div>
    </div>
  );
}
