"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { storage } from "@/utils/storage";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = storage.getToken();

    if (token) {
      router.replace("/home");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return null;
}
