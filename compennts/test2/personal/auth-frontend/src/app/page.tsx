"use client";

import { useRouter } from "next/navigation";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    await fetch("api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    await router.push("/login");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray50">
      <div className="p-8 rounded-[8px] w-96  bg-white shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
        <form className="flex flex-col gap-3" action="" onSubmit={handleSubmit}>
          <h2 className="text-[20px] text-black font-semibold text-center mb-6">
            Signin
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
            Signin
          </button>
        </form>
      </div>
    </div>
  );
}
