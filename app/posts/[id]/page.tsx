import { getPost } from "@/lib/api";

import CommentList from "@/components/commentList";

import CommentForm from "@/components/commentForm";



interface PostPageProps {
  params: Promise<{
    id: string;
  }>;
}



export default async function PostPage({
  params,
}: PostPageProps) {
  const {id} = await params
  const post = await getPost(id);

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold">
        {post.title}
      </h1>

      <p className="mt-6 whitespace-pre-wrap">
        {post.content}
      </p>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">
          Comments
        </h2>

        <CommentList
          comments={post.comments}
        />

        <CommentForm
          postId={post.id}
        />
      </div>
    </main>
  );
}