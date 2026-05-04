"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isLoaded, userId } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded) {
      if (userId) {
        router.push("/editor");
      } else {
        router.push("/sign-in");
      }
    }
  }, [isLoaded, userId, router]);

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <div className="animate-pulse text-text-muted">Redirecting...</div>
    </div>
  );
}