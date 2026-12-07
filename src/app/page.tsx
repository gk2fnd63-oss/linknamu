import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 pb-12 pt-6 sm:px-8 sm:pt-10">
      <div className="mb-8 flex w-full justify-end sm:mb-10">
        <ThemeToggle />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      <LinkList links={profile.links} />
      <footer className="mt-auto pt-16 text-xs tracking-wide text-stone-400 dark:text-stone-500">
        링크나무
      </footer>
    </main>
  );
}
