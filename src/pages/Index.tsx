import MainLayout from "@/components/fox/MainLayout";
import StoriesBar from "@/components/fox/StoriesBar";
import PostComposer from "@/components/fox/PostComposer";
import PostCard, { PostData } from "@/components/fox/PostCard";
import IrisSidebar from "@/components/fox/IrisSidebar";

const posts: PostData[] = [
  {
    id: 1,
    user: { name: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", verified: true, handle: "anasilva" },
    content: "O pôr do sol hoje foi simplesmente mágico ✨ A natureza sempre nos surpreende com suas cores.",
    media: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
    likes: 12800, comments: 342, shares: 89, time: "2h",
  },
  {
    id: 2,
    user: { name: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", verified: false, handle: "pedrolima" },
    content: "Acabei de lançar meu novo projeto de design! O que vocês acham? 🎨",
    media: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600",
    likes: 5400, comments: 128, shares: 45, time: "4h",
  },
  {
    id: 3,
    user: { name: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", verified: true, handle: "mariasantos" },
    content: "A tecnologia está mudando a forma como nos conectamos. O Fox é a prova disso! 🦊",
    likes: 2400, comments: 56, shares: 23, time: "6h",
  },
  {
    id: 4,
    user: { name: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", verified: false, handle: "lucasoliv" },
    content: "Explorando novos horizontes 🌄",
    media: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600",
    likes: 8900, comments: 203, shares: 67, time: "8h",
  },
];

const Index = () => (
  <MainLayout rightSidebar={<IrisSidebar />}>
    <StoriesBar />
    <PostComposer />
    {posts.map((post) => (
      <PostCard key={post.id} post={post} />
    ))}
  </MainLayout>
);

export default Index;
