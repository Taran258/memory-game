export default function Card({ card, isFlipped, onClick }) {
  return (
    <button
      className={`aspect-[3/4] w-full rounded-lg flex items-center justify-center text-3xl transition-transform transform ${
        isFlipped ? "bg-white text-slate-900 scale-100" : "bg-gradient-to-br from-slate-700 to-slate-600 text-white"
      }`}
      onClick={onClick}
      aria-pressed={isFlipped}
    >
      {isFlipped ? card.value : "❓"}
    </button>
  );
}
