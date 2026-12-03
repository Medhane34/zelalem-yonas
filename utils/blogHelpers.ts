import { urlFor } from '@/lib/sanity';
import { getLatestPosts, getCategories, getAuthors } from '@/lib/queries/blog';

export async function fetchPosts() {
  return await getLatestPosts();
}

export async function fetchCategories() {
  return await getCategories();
}

export async function fetchAuthors() {
  return await getAuthors();
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function getImageUrl(imageRef: any) {
  return urlFor(imageRef);
}