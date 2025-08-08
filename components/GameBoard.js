import { useEffect, useMemo, useState, useRef } from "react";
import Card from "./Card";

const EMOJIS = ["🍎","🍌","🍇","🍓","🍒","🍍","🥝","🍉"];

function makeDeck() {
  const pairs = EMOJIS.slice(0, 8); // 8 pairs -> 16 cards
  const deck = pairs.flatMap((v, i) => [
    { id: `${i}-a`, value: v },
    { id: `${i}-b`, value: v },
  ]);
  // shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  // add state fields
  return deck.map((c) => ({ ...c, matched: false }));
}

export default function GameBoard() {
  const [deck, setDeck] = useState(() => makeDeck());
  const [flipped, setFlipped] = useState([]); // ids of flipped cards (max 2)
  const [moves, setMoves] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);
  const [best, setBest] = useState(() => {
    try {
      const b = localStorage.getItem("memory_best");
      return b ? JSON.parse(b) : null;
    } catch { return null; }
  });

  // Start / stop timer
  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  // When two cards flipped, check match
  useEffect(() => {
    if (flipped.length === 2) {
      setIsBlocked(true);
      setMoves(m => m + 1);
      const [a, b] = flipped.map(id => deck.find(c => c.id === id));
      if (a.value === b.value) {
        // match
        setTimeout(() => {
          setDeck(d => d.map(c => c.id === a.id || c.id === b.id ? { ...c, matched: true } : c));
          setFlipped([]);
          setIsBlocked(false);
        }, 500);
      } else {
        // not match -> flip back
        setTimeout(() => {
          setFlipped([]);
          setIsBlocked(false);
        }, 900);
      }
    }
  }, [flipped]);

  // check win
  useEffect(() => {
    if (deck.every(c => c.matched)) {
      setRunning(false);
      // update best
      const score = { moves, time };
      try {
        const prev = localStorage.getItem("memory_best");
        const prevObj = prev ? JSON.parse(prev) : null;
        const better = !prevObj || (moves < prevObj.moves) || (moves === prevObj.moves && time < prevObj.time);
        if (better) {
          localStorage.setItem("memory_best", JSON.stringify(score));
          setBest(score);
        }
      } catch {}
    }
  }, [deck, moves, time]);

  const restart = () => {
    setDeck(makeDeck());
    setFlipped([]);
    setMoves(0);
    setTime(0);
    setIsBlocked(false);
    setRunning(false);
  };

  const handleFlip = (cardId) => {
    if (isBlocked) return;
    if (!running) setRunning(true);
    // ignore already matched or already flipped
    const card = deck.find(c => c.id === cardId);
    if (card.matched) return;
    if (flipped.includes(cardId)) return;
    if (flipped.length === 1) {
      setFlipped(f => [...f, cardId]);
    } else {
      setFlipped([cardId]);
    }
  };

  const gridCols = "grid-cols-4";

  return (
    <div className="bg-slate-800/60 rounded-xl p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-4 items-center">
          <div className="text-sm">
            <div>Moves: <span className="font-semibold">{moves}</span></div>
            <div>Time: <span className="font-semibold">{time}s</span></div>
          </div>
          <div className="text-sm">
            Best: {best ? <span className="font-semibold">{best.moves} moves · {best.time}s</span> : <span className="text-slate-400">—</span>}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={restart}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm font-medium"
          >
            Restart
          </button>
          <button
            onClick={() => { setDeck(makeDeck()); setFlipped([]); setMoves(0); setTime(0); setRunning(false); }}
            className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded-md text-sm"
          >
            New Shuffle
          </button>
        </div>
      </div>

      <div className={`mt-6 grid ${gridCols} gap-4 sm:grid-cols-4`} >
        {deck.map(card => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flipped.includes(card.id) || card.matched}
            onClick={() => handleFlip(card.id)}
          />
        ))}
      </div>

      <div className="mt-4 text-xs text-slate-300">
        Tip: Try to remember card locations. Matches are removed when both cards match.
      </div>
    </div>
  );
}
