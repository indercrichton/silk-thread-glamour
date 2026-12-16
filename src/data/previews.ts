export type Preview = {
  studio: string;
  src: string;
  poster: string;
  title: string;
  caption: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const previews: Preview[] = [
  {
    studio: "art-lingerie",
    src: "/previews/art-lingerie-tour.mp4",
    poster: "/previews/art-lingerie-poster.jpg",
    title: "Art-Lingerie 首页短预告",
    caption: "片商官网首页上的一段，大约一分十七秒。蕾丝、吊袜带和丝袜。不自动播放。",
    sourceUrl: "https://www.art-lingerie.com/",
    sourceLabel: "Art-Lingerie 官网首页",
  },
  {
    studio: "onlysilkandsatin",
    src: "/previews/silk-tour.mp4",
    poster: "/previews/silk-poster.jpg",
    title: "OnlySilkAndSatin 首页短预告",
    caption: "片商官网首页上的一段，大约五十八秒。缎面和丝袜。不自动播放。",
    sourceUrl: "https://www.onlysilkandsatin.com/",
    sourceLabel: "OnlySilkAndSatin 官网首页",
  },
  {
    studio: "only-secretaries",
    src: "/previews/secretaries-tour.mp4",
    poster: "/previews/secretaries-poster.jpg",
    title: "Only-Secretaries 首页短预告",
    caption: "片商官网首页上的一段，大约四十九秒。办公室布景、衬衫和丝袜。不自动播放。",
    sourceUrl: "https://www.only-secretaries.com/",
    sourceLabel: "Only-Secretaries 官网首页",
  },
  {
    studio: "only-opaques",
    src: "/previews/opaques-tour.mp4",
    poster: "/previews/opaques-poster.jpg",
    title: "Only-Opaques 首页短预告",
    caption: "片商官网首页上的一段，大约一分九秒。不透明的颜色是主语。不自动播放。",
    sourceUrl: "https://www.only-opaques.com/",
    sourceLabel: "Only-Opaques 官网首页",
  },
];

export function previewForStudio(slug: string) {
  return previews.find((item) => item.studio === slug);
}
