"use client";
import { COOKIE } from "@/enum/auth";
import { deleteCookie } from "@/utils/cookie.util";
import { cookies } from "next/headers";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div>
      admin page
      <button
        onClick={() => {
          deleteCookie(COOKIE.ACCESS_TOKEN);
          router.push("/admin/login");
        }}
      >
        logout
      </button>
    </div>
  );
}
