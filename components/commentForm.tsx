"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";


interface CommentFormProps {
  postId: number;
}



export default function CommentForm({
  postId,
}: CommentFormProps) {
  const router = useRouter();
  const [content, setContent] =
    useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    await fetch(
      `http://localhost:3001/comments/post/${postId}`,
      {
        method: "POST",

        credentials: "include",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          content,
        }),
      }
    );

    setContent("");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6"
    >
      <textarea
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="w-full border p-4 rounded"
        placeholder="Write a comment..."
      />

      <button
        type="submit"
        className="mt-4 bg-black text-white px-4 py-2 rounded"
      >
        Submit Comment
      </button>
    </form>
  );
}