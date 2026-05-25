"use client";
import { useRouter } from "next/navigation";
import { Button } from "../components/ui/button";

export default function NotFound() {
    const router = useRouter()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-6xl font-bold text-red-500">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-600">
        Sorry, the page you are looking for does not exist.
      </p>

      <Button
        onClick={() => router.back()}
        className="mt-6 rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
      >
        Go Back
      </Button>
    </div>
  );
}