export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatar: string;
  links: LinkItem[];
};

// 이 파일을 수정해 내 프로필과 링크를 바꿀 수 있습니다.
export const profile: Profile = {
  name: "유개발",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요",
  avatar: "/profile.jpg",
  links: [
    { id: "github", title: "😁 깃허브", url: "https://github.com/gk2fnd63-oss/linknamu" },
    { id: "blog", title: "😊 블로그", url: "https://velog.io/@gk2fnd63/posts" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com" },
  ],
};
