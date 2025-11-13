"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { storage } from "@/utils/storage";

export default function PreLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const token = storage.getToken();
    if (token) router.replace("/dashboard");
  }, [router]);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bgImage.jpg')" }}
    >
      {children}
    </div>
  );
}
