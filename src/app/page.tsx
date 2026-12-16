import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 클릭 수를 매 요청마다 최신으로 보여주기 위해 동적 렌더링
export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-5">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      <ul className="mt-9 flex flex-col gap-2.5">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={counts ? counts[link.id] ?? 0 : undefined} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-12 text-center text-xs tracking-wide text-zinc-400 dark:text-zinc-600">
        링크나무
      </footer>
    </main>
  );
}
