import { settings } from "@/configs/settings";
export default function Footer() {
  return (
    <footer className="h-16 bg-white text-black dark:bg-gray-800 dark:text-white">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}