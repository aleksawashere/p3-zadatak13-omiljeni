import FavoritesClient from "@/components/FavoritesClient";
import Link from "next/link";

export default function OmiljeniPage() {
    return (
        <main className="mx-auto max-w-3xl p-6">
            <Link href="/filmovi" className="text-sm text-indigo-600">← Filmovi</Link>
            <h1 className="mb-4 mt-2 text-2xl font-bold">Omiljeni filmovi</h1>
            <FavoritesClient />
        </main>
    );
}
