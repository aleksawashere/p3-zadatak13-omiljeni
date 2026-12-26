"use client";

import { useEffect, useState } from "react";

type FavoriteDto = { id: string; title: string; year: number };

export default function FavoritesClient() {
    const [error, setError] = useState("");
    // ZAHTEV 7: stanje movies
    const [movies, setMovies] = useState<FavoriteDto[]>([]);

    const handleLoad = async () => {
        // ZAHTEV 7: učitati omiljene filmove; ako odgovor nije uspešan, poruku upisati u error
        const res = await fetch("/api/favorites");
        const data = await res.json();

        if (!res.ok) {
            setError(data.error);
            return;
        }
        setMovies(data);
    };

    const removeFavorite = async (id: string) => {
        // ZAHTEV 8: ukloniti film iz omiljenih, pa ponovo učitati listu
        await fetch(`/api/movies/${id}/favorite`, { method: "DELETE" });
        handleLoad();
    };

    useEffect(() => {
        // ZAHTEV 7: pozvati handleLoad
        handleLoad();
    }, []);

    return (
        <>
            {error && <p className="text-red-600">{error}</p>}
            {/* ZAHTEV 7: tekst kada nema omiljenih filmova */}
            {!error && movies.length === 0 && <p>Nema omiljenih filmova.</p>}
            <ul className="flex flex-col gap-2">
                {/* ZAHTEV 7 i 8: naslov i godina svakog filma i dugme za uklanjanje */}
                {movies.map((m) => (
                    <li key={m.id}>
                        {`${m.title} (${m.year})`}
                        <button onClick={() => removeFavorite(m.id)} className="border px-2">Ukloni</button>
                    </li>
                ))}
            </ul>
        </>
    );
}
