"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export default function AuthToast() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (params.get("auth") === "success") {
      toast.success("Logged in successfully. Welcome back!", {
        id: "auth-success",
      });
      router.replace("/");
    }
  }, [params, router]);

  return null;
}