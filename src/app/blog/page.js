import Screen from "@/screens/Blog";
import { getPosts } from '@/lib/blog';

export const metadata = { title: "Blog" };
export const revalidate = 300;

export default async function Page() {
  const posts = await getPosts();
  return <Screen posts={posts || undefined} />;
}
