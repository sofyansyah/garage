'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEY, initialBikes } from '../lib/garage-data';

const GarageContext = createContext(null);

export function GarageProvider({ children }) {
  const [bikes, setBikes] = useState(initialBikes);
  const [liked, setLiked] = useState([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.bikes)) setBikes(parsed.bikes);
        if (Array.isArray(parsed?.liked)) setLiked(parsed.liked);
      }
    } catch {
      // Abaikan data localStorage yang rusak
    } finally {
      setReady(true);
    }
  }, []);

  const persist = useCallback((nextBikes, nextLikes) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ bikes: nextBikes, liked: nextLikes })
      );
      setBikes(nextBikes);
      setLiked(nextLikes);
      setError('');
      return true;
    } catch {
      setError('Penyimpanan browser penuh. Kurangi jumlah atau ukuran foto.');
      return false;
    }
  }, []);

  const toggleLike = useCallback(
    (id) => {
      const isLiked = liked.includes(id);
      const nextLikes = isLiked ? liked.filter((x) => x !== id) : [...liked, id];
      const nextBikes = bikes.map((b) =>
        b.id === id ? { ...b, likes: Math.max(0, b.likes + (isLiked ? -1 : 1)) } : b
      );
      persist(nextBikes, nextLikes);
    },
    [bikes, liked, persist]
  );

  const addBike = useCallback(
    (form) => {
      const newBike = {
        ...form,
        name: form.name.trim(),
        owner: form.owner.trim(),
        city: form.city.trim(),
        story: form.story.trim(),
        id: crypto.randomUUID(),
        likes: 0,
        comments: [],
        mine: true,
      };
      const ok = persist([newBike, ...bikes], liked);
      return ok ? newBike : null;
    },
    [bikes, liked, persist]
  );

  const addComment = useCallback(
    (bikeId, { author, text }) => {
      const cleanAuthor = author.trim();
      const cleanText = text.trim();
      if (!cleanAuthor || !cleanText) return false;

      const newComment = {
        id: crypto.randomUUID(),
        author: cleanAuthor,
        text: cleanText,
        createdAt: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };

      const nextBikes = bikes.map((b) =>
        b.id === bikeId
          ? { ...b, comments: [newComment, ...(Array.isArray(b.comments) ? b.comments : [])] }
          : b
      );
      return persist(nextBikes, liked);
    },
    [bikes, liked, persist]
  );

  return (
    <GarageContext.Provider
      value={{ bikes, liked, ready, error, setError, toggleLike, addBike, addComment }}
    >
      {children}
    </GarageContext.Provider>
  );
}

export function useGarage() {
  const ctx = useContext(GarageContext);
  if (!ctx) throw new Error('useGarage harus dipakai di dalam GarageProvider');
  return ctx;
}
