import { db } from "@/db";
import { favorites, movies } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET /api/favorites
export async function GET() {
    const user = await getCurrentUser();
    // ZAHTEV 7: nije prijavljen (401)
    if (!user) {
        return NextResponse.json({ error: "Niste prijavljeni" }, { status: 401 });
    }

    // ZAHTEV 7: vratiti omiljene filmove ovog korisnika, po naslovu (200)
    const data = await db
        .select({ id: movies.id, title: movies.title, year: movies.year })
        .from(favorites)
        .innerJoin(movies, eq(favorites.movieId, movies.id))
        .where(eq(favorites.userId, user.sub))
        .orderBy(movies.title);

    return NextResponse.json(data);
}
