import { cache } from 'react';
import { isAxiosError } from 'axios';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';
import NoteDetailsClient from './NoteDetails.client';
import css from './NoteDetails.module.css';

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}
const getNote = cache(async (id: string) => {
  try {
    return await fetchNoteById(id);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) notFound();
    throw error;
  }
});
export async function generateMetadata({ params }: NoteDetailsProps) {
  const { id } = await params;
  const note = await getNote(id);
  return pageMetadata(
    note.title + ' | NoteHub',
    note.content?.trim().slice(0, 160) ||
      'View the note “' + note.title + '” in NoteHub.',
    '/notes/' + encodeURIComponent(id),
  );
}
export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => getNote(id),
  });
  return (
    <main className={css.main}>
      <HydrationBoundary state={dehydrate(client)}>
        <NoteDetailsClient />
      </HydrationBoundary>
    </main>
  );
}
