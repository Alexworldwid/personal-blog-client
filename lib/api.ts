import {Post} from "@/types";
const BASE_URL = process.env.BACKEND_URL || "http://localhost:3001";

export async function getPosts(): Promise<Post[]> {
    const response = await fetch(
        `${BASE_URL}/posts`,
        {
            cache: "no-store"
        }
    );

    if (!response.ok) {
        throw new Error("failed to fetch posts")
    }

    return response.json();
}

export async function getPost(
  id: string
): Promise<Post> {
  const response = await fetch(
    `${BASE_URL}/posts/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
        `Failed to fetch post: ${response.status}`
    );      
  }

  const data = await response.json();

  console.log(data);

  return data;
}

