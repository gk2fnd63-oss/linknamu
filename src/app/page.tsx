import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 py-12">
      <div className="mb-4 flex w-full justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      <LinkList links={profile.links} />
      <footer className="mt-12 text-xs text-gray-400">링크나무</footer>
    </main>
  );
}
