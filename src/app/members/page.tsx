import Image from "next/image";
import { members } from "../../configs/member";
import { settings } from "@/configs/settings";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: `${settings.companyName} Members`,
  description: `${settings.companyName}で技術発信しているメンバーを紹介します。`,
};

export default function MembersPage() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-[calc(100vh-160px)]">
      <div className="container mx-auto my-10 px-4">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Members
        </h1>

        <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
          {settings.companyName}で技術発信しているメンバーを紹介します。
        </p>
      </div>

      <div className="my-10 flex-1">
        <div className="mx-auto max-w-7xl px-4">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <li key={member.name} className="mx-auto max-w-sm text-center">

                <Image
                  src={member.avatarUrl}
                  alt={member.name}
                  width={240}
                  height={240}
                  className="mx-auto rounded-full object-cover"
                />
                <h2 className="mt-6 text-4xl font-bold text-white">{member.name}</h2>

                <p className="mt-3 text-sm leading-7 text-gray-200">{member.bio}</p>
                <div className="mt-2 inline-block rounded bg-sky-950 bg-opacity-60 px-3 py-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
                    {member.role}
                  </p>
                </div>

              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
