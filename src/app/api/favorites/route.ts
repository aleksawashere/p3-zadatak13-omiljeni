import { db } from "@/db";
import { favorites, movies } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// GET /api/favorites
export async function GET() {
    const user = await getCurrentUser();
    // ZAHTEV 7: nije prijavljen (401)


    // ZAHTEV 7: vratiti omiljene filmove ovog korisnika, po naslovu (200)

}
