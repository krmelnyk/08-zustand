import { pageMetadata } from '@/lib/metadata';
import css from './Home.module.css';
export const metadata = pageMetadata(
  'Page not found | NoteHub',
  'The requested NoteHub page does not exist.',
  '/404',
);
export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
