"use client";

import MovieCard from "@/components/MovieCard";
import MovieForm from "@/components/MovieForm";
import { CurrentUser, GenreDto, MovieDto } from "@/shared/types";
import Link from "next/link";
import { useEffect, useState } from "react";

type Props = {
    genres: GenreDto[];
    user: CurrentUser | null;
};

export default function MoviesClient({ genres, user }: Props) {
    const [movies, setMovies] = useState<MovieDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(0);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadMovies = async () => {
            const res = await fetch("/api/movies");
            const data = await res.json();
            setMovies(data);
            setLoading(false);
        };
        loadMovies();
    }, [reload]);

    const toggleWatched = async (movie: MovieDto) => {
        await fetch(`/api/movies/${movie.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ watched: !movie.watched }),
        });
        setReload(reload + 1);
    };

    const addFavorite = async (id: string) => {
        // ZAHTEV 8: dodati film u omiljene, pa u message upisati poruku o uspehu ili grešku iz odgovora
        const res = await fetch(`/api/movies/${id}/favorite`, { method: "POST" });

        if (!res.ok) {
            const data = await res.json();
            setMessage(data.error);
            return;
        }
        setMessage("Film je dodat u omiljene.");
    };

    const deleteMovie = async (id: string) => {
        await fetch(`/api/movies/${id}`, { method: "DELETE" });
        setReload(reload + 1);
    };

    return (
        <>
            {user ? (
                <MovieForm genres={genres} onCreated={() => setReload(reload + 1)} />
            ) : (
                <p className="mb-6 text-gray-600">
                    <Link href="/login" className="text-indigo-600">Prijavite se</Link> da biste dodali film.
                </p>
            )}
            {message && <p className="mb-4 text-sm">{message}</p>}
            {loading ? (
                <p>Učitavanje...</p>
            ) : movies.length === 0 ? (
                <p className="text-gray-500">Nema filmova.</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {movies.map((m) => (
                        <MovieCard
                            key={m.id}
                            title={m.title}
                            year={m.year}
                            genre={m.genre}
                            watched={m.watched}
                            onToggle={() => toggleWatched(m)}
                            canDelete={user !== null && m.userId === user.id}
                            onDelete={() => deleteMovie(m.id)}
                            // ZAHTEV 8: proslediti addFavorite, samo ako je korisnik prijavljen
                            onFavorite={user ? () => addFavorite(m.id) : undefined}
                        />
                    ))}
                </div>
            )}
        </>
    );
}
