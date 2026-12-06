import { notFound } from 'next/navigation';
import Screen from "@/screens/Blog";
import { getPost } from '@/lib/blog';

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post?.title || 'Blog', description: post?.excerpt || undefined };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <Screen post={post} />;
}
