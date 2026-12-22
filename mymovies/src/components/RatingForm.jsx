import { useActionState } from "react";

export default function RatingForm({ movie }) {
    const [state, formAction, isPending] = useActionState(saveRating, {
        rating: movie.rating,
        error: null,
    });

    async function saveRating(prevState, formData) {
        const rating = Number(formData.get("rating"));

        try {
            const res = await fetch(
                `http://localhost:3000/movies/${movie.id}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({rating}),
                },
            );

            if (!res.ok) {
                throw new Error("Erro ao gravar a nota");
            }

            return { rating, error: null };
        } catch (error) {
            return { ...prevState, error: `Nao foi possivel gravar a nota.` };
        }
    }

    return (
        <section>
            <span className={`badge ${state.rating >= 8 ? "high" : "normal"}`}>
                ⭐️ {state.rating?.toFixed(1) ?? "Sem Rating"}
            </span>
            <form className="movie-form" action={formAction}>
                <label htmlFor="rating">A minha nota (0 a 10)</label>
                <input
                    id="rating"
                    name="rating"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    defaultValue={state.rating}
                    required
                />
                <button type="submit" disabled={isPending}>
                    {isPending ? "A Gravar..." : "Avaliar"}
                </button>
                {state.error && <p className="status error">{state.error}</p>}
            </form>
        </section>
    );
}
