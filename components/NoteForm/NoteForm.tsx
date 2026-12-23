'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { noteTags, type NoteTag } from '@/types/note';
import { createNote } from '@/lib/api';
import { useNoteStore } from '@/lib/store/noteStore';
import css from './NoteForm.module.css';

export default function NoteForm() {
  const { draft, setDraft, clearDraft } = useNoteStore();
  const router = useRouter();
  const client = useQueryClient();
  const [titleError, setTitleError] = useState(false);
  const creation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      void client.invalidateQueries({ queryKey: ['notes'] });
      router.back();
    },
  });
  function handleSubmit(data: FormData) {
    const title = String(data.get('title') ?? '').trim();
    if (title.length < 3) {
      setTitleError(true);
      return;
    }
    creation.mutate({ ...draft, title });
  }
  return (
    <form className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          autoFocus
          id="title"
          type="text"
          name="title"
          className={css.input}
          required
          minLength={3}
          maxLength={50}
          disabled={creation.isPending}
          value={draft.title}
          onChange={(e) => {
            setTitleError(false);
            setDraft({ title: e.target.value });
          }}
        />
        {titleError && (
          <span role="alert" className={css.error}>
            Enter at least 3 characters after trimming spaces.
          </span>
        )}
      </div>
      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          maxLength={500}
          className={css.textarea}
          disabled={creation.isPending}
          value={draft.content}
          onChange={(e) => setDraft({ content: e.target.value })}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          required
          className={css.select}
          disabled={creation.isPending}
          value={draft.tag}
          onChange={(e) => setDraft({ tag: e.target.value as NoteTag })}
        >
          {noteTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>
      {creation.isError && (
        <p role="alert" className={css.error}>
          Could not create the note. Please try again.
        </p>
      )}
      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          disabled={creation.isPending}
          onClick={() => router.back()}
        >
          Cancel
        </button>
        <button
          type="submit"
          formAction={handleSubmit}
          className={css.submitButton}
          disabled={creation.isPending}
        >
          {creation.isPending ? 'Creating…' : 'Create note'}
        </button>
      </div>
    </form>
  );
}
