import { db } from "@/db";
import { favorites, movies } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// POST /api/movies/[id]/favorite
export async function POST(_req: Request, { params }: Params) {
    const { id } = await params;

    const user = await getCurrentUser();
    // ZAHTEV 5: nije prijavljen (401)
    if (!user) {
        return NextResponse.json({ error: "Niste prijavljeni" }, { status: 401 });
    }

    const [movie] = await db.select().from(movies).where(eq(movies.id, id));
    // ZAHTEV 5: film ne postoji (404)
    if (!movie) {
        return NextResponse.json({ error: "Film ne postoji" }, { status: 404 });
    }

    // ZAHTEV 5: film je već u omiljenim ovog korisnika (409)
    const [exists] = await db
        .select()
        .from(favorites)
        .where(and(eq(favorites.userId, user.sub), eq(favorites.movieId, id)));
    if (exists) {
        return NextResponse.json({ error: "Film je već u omiljenim" }, { status: 409 });
    }

    // ZAHTEV 5: upisati film u omiljene i vratiti nov red (201)
    const [favorite] = await db
        .insert(favorites)
        .values({ userId: user.sub, movieId: id })
        .returning();

    return NextResponse.json(favorite, { status: 201 });
}

// DELETE /api/movies/[id]/favorite
export async function DELETE(_req: Request, { params }: Params) {
    const { id } = await params;

    const user = await getCurrentUser();
    // ZAHTEV 6: nije prijavljen (401)
    if (!user) {
        return NextResponse.json({ error: "Niste prijavljeni" }, { status: 401 });
    }

    // ZAHTEV 6: ukloniti film iz omiljenih (200), film nije u omiljenim (404)
    const [favorite] = await db
        .delete(favorites)
        .where(and(eq(favorites.userId, user.sub), eq(favorites.movieId, id)))
        .returning();

    if (!favorite) {
        return NextResponse.json({ error: "Film nije u omiljenim" }, { status: 404 });
    }
    return NextResponse.json({ id });
}
