import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-6 pb-12 pt-16 sm:pt-20">
      <ThemeToggle />
      {/* 상단: 원형 프로필 사진 · 이름 · 한 줄 소개 */}
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      {/* 하단: 링크 카드 목록 (세로 배치) */}
      <LinkList links={profile.links} />
    </main>
  );
}
