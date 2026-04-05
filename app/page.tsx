"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main className="w-full">
      <section
        className="h-screen flex flex-col justify-center items-center text-center text-white bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-photo/arrangement-black-friday-shopping-carts-with-copy-space_23-2148667047.jpg')",
        }}
      >
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          Product Management System
        </h1>

        <p className="max-w-xl text-lg mb-6 drop-shadow">
          Manage your products easily with our simple and powerful dashboard.
          Add, edit, and track products in one place.
        </p>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded text-lg"
        >
          View Products
        </button>
      </section>
    </main>
  );
}
