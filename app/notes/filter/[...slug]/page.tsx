import { pageMetadata } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { noteTags } from '@/types/note';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';
export const dynamic = 'force-dynamic';

interface NotesPageProps {
  params: Promise<{ slug: string[] }>;
}
function getFilter(slug: string[]) {
  const tag = noteTags.find((value) => value === slug[0]);
  if (slug.length !== 1 || (!tag && slug[0] !== 'all')) notFound();

  return tag;
}
export async function generateMetadata({ params }: NotesPageProps) {
  const { slug } = await params;
  const tag = getFilter(slug);
  return pageMetadata(
    `${tag ?? 'All'} notes | NoteHub`,
    tag
      ? `Browse notes tagged ${tag} in NoteHub.`
      : 'Browse all your notes in NoteHub.',
    '/notes/filter/' + slug[0],
  );
}
export default async function Notes({ params }: NotesPageProps) {
  const { slug } = await params;
  const tag = getFilter(slug);
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () => fetchNotes({ page: 1, search: '', tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient key={slug[0]} tag={tag} />
    </HydrationBoundary>
  );
}
