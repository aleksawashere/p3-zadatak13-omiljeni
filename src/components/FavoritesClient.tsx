"use client";

import { useEffect, useState } from "react";

type FavoriteDto = { id: string; title: string; year: number };

export default function FavoritesClient() {
    const [error, setError] = useState("");
    // ZAHTEV 7: stanje movies

    const handleLoad = async () => {
        // ZAHTEV 7: učitati omiljene filmove; ako odgovor nije uspešan, poruku upisati u error

    };

    const removeFavorite = async (id: string) => {
        // ZAHTEV 8: ukloniti film iz omiljenih, pa ponovo učitati listu

    };

    useEffect(() => {
        // ZAHTEV 7: pozvati handleLoad

    }, []);

    return (
        <>
            {error && <p className="text-red-600">{error}</p>}
            {/* ZAHTEV 7: tekst kada nema omiljenih filmova */}
            <ul className="flex flex-col gap-2">
                {/* ZAHTEV 7 i 8: naslov i godina svakog filma i dugme za uklanjanje */}
            </ul>
        </>
    );
}
