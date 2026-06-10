import { settings } from "@/configs/settings";
import Image from "next/image";
import Link from "next/link";


export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white py-3 text-black dark:bg-gray-800 dark:text-white md:h-16 md:py-0">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-4 md:h-full md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="logo" width={40} height={40} />
          <Link href="/" className="mb-0 text-sm font-semibold tracking-widest text-sky-400 md:text-2xl">
            {settings.blogTitle}
          </Link>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/members">Members</Link>
          {settings.aboutURL && (
            <Link href={settings.aboutURL} target="_blank" rel="noopener noreferrer">About</Link>

          )}
          {settings.githubURL && (
            <Link href={settings.githubURL} target="_blank" rel="noopener noreferrer">GitHub</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
