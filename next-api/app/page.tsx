"use client"

import Image from "next/image";
import Users from "./components/users";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        {/* 추가 컴포넌트 */}
        <div className="my-5 ">
          <Users />
        </div>
      </main>
    </div>
  );
}
