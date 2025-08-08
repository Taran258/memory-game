export default function GameHeader() {
  return (
    <header className="mb-6 flex items-center justify-between">
      <h1 className="text-2xl md:text-3xl font-bold">Memory Match</h1>
      <p className="text-sm text-slate-300 max-w-xl">
        Flip two cards to find matching pairs. Try to clear the board in as few moves and time as possible.
      </p>
    </header>
  );
}
