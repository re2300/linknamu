export type IconName = "github" | "blog" | "instagram" | "youtube" | "link";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 카드 왼쪽에 표시할 아이콘. 없으면 기본 링크 아이콘을 씁니다. */
  icon?: IconName;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "re2300",
  bio: "바이브코딩 배우는 중",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/re2300", icon: "github" },
    { id: "blog", title: "기술 블로그", url: "https://velog.io", icon: "blog" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com", icon: "instagram" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com", icon: "youtube" },
  ],
};
