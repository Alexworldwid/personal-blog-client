import Link from "next/link";

import { Post } from "@/types";



interface PostCardProps {
  post: Post;
}



export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-semibold">
        {post.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {post.excerpt}
      </p>

      <Link
        href={`/posts/${post.id}`}
        className="inline-block mt-4 text-blue-600"
      >
        Read More
      </Link>
    </div>
  );
}