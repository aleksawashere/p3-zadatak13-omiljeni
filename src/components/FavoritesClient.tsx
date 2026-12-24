"use client";

import { useEffect, useState } from "react";

type FavoriteDto = { id: string; title: string; year: number };

export default function FavoritesClient() {
    const [movies, setMovies] = useState<FavoriteDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reload, setReload] = useState(0);

    useEffect(() => {
        const loadFavorites = async () => {
            const res = await fetch("/api/favorites");
            const data = await res.json();
            if (res.ok) {
                setMovies(data);
            } else {
                setError(data.error);
            }
            setLoading(false);
        };
        loadFavorites();
    }, [reload]);

    const removeFavorite = async (id: string) => {
        await fetch(`/api/movies/${id}/favorite`, { method: "DELETE" });
        setReload(reload + 1);
    };

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (movies.length === 0) return <p>Nema omiljenih filmova.</p>;

    return (
        <ul className="flex flex-col gap-2">
            {movies.map((m) => (
                <li key={m.id} className="flex items-center justify-between rounded border p-3">
                    {`${m.title} (${m.year})`}
                    <button onClick={() => removeFavorite(m.id)} className="rounded border px-2 py-1 text-sm">Ukloni</button>
                </li>
            ))}
        </ul>
    );
}
