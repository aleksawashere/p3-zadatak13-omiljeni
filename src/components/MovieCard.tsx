type Props = {
    title: string;
    year: number;
    genre: string;
    watched: boolean;
    onToggle: () => void;
    canDelete: boolean;
    onDelete: () => void;
    // ZAHTEV 8: opcioni prop onFavorite
    onFavorite?: () => void;
};

export default function MovieCard(props: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{props.title}</h2>
            <p className="text-sm text-gray-500">{props.genre} • {props.year}</p>
            {props.watched && <p className="mt-1 text-sm text-green-700">✓ Odgledano</p>}
            <div className="mt-3 flex gap-2">
                <button onClick={props.onToggle} className="rounded border px-2 py-1 text-sm">
                    {props.watched ? "Vrati na listu" : "Odgledano"}
                </button>
                {/* ZAHTEV 8: dugme „U omiljene”, samo ako je onFavorite prosleđen */}
                {props.onFavorite && <button onClick={props.onFavorite} className="border px-2">U omiljene</button>}
                {props.canDelete && (
                    <button onClick={props.onDelete} className="rounded border border-red-300 px-2 py-1 text-sm text-red-700">
                        Obriši
                    </button>
                )}
            </div>
        </div>
    );
}
