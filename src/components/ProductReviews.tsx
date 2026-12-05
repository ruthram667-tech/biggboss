'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Star } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const KEY = 'bb_reviews';

function Stars({ value, size = 16, onPick }: { value: number; size?: number; onPick?: (n: number) => void }) {
  return (
    <div className="flex gap-0.5" role={onPick ? 'radiogroup' : undefined} aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onPick}
          onClick={() => onPick?.(n)}
          aria-label={`${n} star`}
          className={onPick ? 'cursor-pointer' : 'cursor-default'}
        >
          <Star
            style={{ width: size, height: size }}
            className={n <= value ? 'fill-[#E2A93B] text-[#E2A93B]' : 'text-gray-300'}
          />
        </button>
      ))}
    </div>
  );
}

export default function ProductReviews({ productId }: { productId: string }) {
  const { user } = useStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [nameInput, setNameInput] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const name = nameInput ?? user?.name ?? '';

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const all = JSON.parse(localStorage.getItem(KEY) || '{}');
        setReviews(all[productId] || []);
      } catch {
        setReviews([]);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || rating < 1 || comment.trim().length < 5) {
      setError('Please add your name, a star rating and a short comment.');
      return;
    }
    const review: Review = {
      id: String(Date.now()),
      name: name.trim().slice(0, 40),
      rating,
      comment: comment.trim().slice(0, 500),
      date: new Date().toISOString(),
    };
    const next = [review, ...reviews];
    setReviews(next);
    try {
      const all = JSON.parse(localStorage.getItem(KEY) || '{}');
      all[productId] = next;
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {}
    setRating(0);
    setComment('');
    setError('');
  };

  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;

  return (
    <section className="mt-16 border-t border-gray-200 pt-12" aria-labelledby="reviews-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="reviews-title" className="text-2xl font-extrabold uppercase tracking-tight">
          Customer Reviews
        </h2>
        {reviews.length > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <Stars value={Math.round(avg)} />
            <span className="font-bold">{avg.toFixed(1)}</span>
            <span className="text-gray-500">({reviews.length})</span>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <form onSubmit={submit} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-bold uppercase tracking-wider">Write a review</p>
          <Stars value={rating} size={24} onPick={setRating} />
          <input
            value={name}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
            maxLength={40}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
          />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="How is the fit and quality?"
            rows={3}
            maxLength={500}
            className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#E2A93B] focus:outline-none"
          />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            className="rounded-lg bg-[#1C1C1E] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#E2A93B] hover:text-[#1C1C1E]"
          >
            Submit Review
          </button>
        </form>

        <div className="space-y-4">
          {reviews.length === 0 && (
            <p className="text-sm text-gray-500">No reviews yet. Be the first to review this product.</p>
          )}
          {reviews.map((r) => (
            <article key={r.id} className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">{r.name}</p>
                <Stars value={r.rating} size={14} />
              </div>
              <p className="mt-2 text-sm text-gray-700">{r.comment}</p>
              <p className="mt-2 text-[11px] text-gray-400">{new Date(r.date).toLocaleDateString('en-IN')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
