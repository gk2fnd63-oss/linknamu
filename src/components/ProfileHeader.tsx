import Image from "next/image";

type Props = { name: string; bio: string; avatar: string };

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_18px_40px_-12px_rgba(170,95,60,0.45)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
        <Image
          src={avatar}
          alt={`${name} 프로필 사진`}
          width={150}
          height={150}
          priority
          className="h-[150px] w-[150px] rounded-full object-cover object-[50%_35%]"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
