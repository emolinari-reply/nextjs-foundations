"use server";

import { db } from '@/lib/server/mutations';
 
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
 
export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
 
  // Save to database
  const post = await db.post.create({
    data: { title, content },
  });
 
  // Revalidate the posts list so it shows the new post
  revalidatePath("/posts");
 
  // Redirect to the newly created post
  // With JavaScript this is a client-side navigation. Without it
  // (progressive enhancement), the browser gets a 303 redirect.
  redirect(`/posts/${post.slug}`);
}