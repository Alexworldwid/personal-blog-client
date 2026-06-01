import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/api";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function Home() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const posts = await getPosts();


  return (
    <main>
      <h1>Welcome to My Blog</h1>

      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </main>
  );
}
