import { db } from "@/db";
import { favorites, movies } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// POST /api/movies/[id]/favorite – dodaje film u omiljene: 401 / 404 / 409 / 201
export async function POST(_req: Request, { params }: Params) {
    const { id } = await params;

    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ error: "Niste prijavljeni" }, { status: 401 });
    }

    const [movie] = await db.select().from(movies).where(eq(movies.id, id));
    if (!movie) {
        return NextResponse.json({ error: "Film ne postoji" }, { status: 404 });
    }

    const [exists] = await db
        .select()
        .from(favorites)
        .where(and(eq(favorites.userId, user.sub), eq(favorites.movieId, id)));
    if (exists) {
        return NextResponse.json({ error: "Film je već u omiljenim" }, { status: 409 });
    }

    const [favorite] = await db
        .insert(favorites)
        .values({ userId: user.sub, movieId: id })
        .returning();

    return NextResponse.json(favorite, { status: 201 });
}

// DELETE /api/movies/[id]/favorite – uklanja film iz omiljenih: 401 / 404 / 200
export async function DELETE(_req: Request, { params }: Params) {
    const { id } = await params;

    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ error: "Niste prijavljeni" }, { status: 401 });
    }

    const [favorite] = await db
        .delete(favorites)
        .where(and(eq(favorites.userId, user.sub), eq(favorites.movieId, id)))
        .returning();

    if (!favorite) {
        return NextResponse.json({ error: "Film nije u omiljenim" }, { status: 404 });
    }
    return NextResponse.json({ id });
}
