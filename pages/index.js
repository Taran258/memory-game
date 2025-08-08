import Head from "next/head";
import GameHeader from "../components/GameHeader";
import GameBoard from "../components/GameBoard";

export default function Home() {
  return (
    <>
      <Head>
        <title>Memory Match — CPAN212 Lab 5</title>
        <meta name="description" content="Memory card game built with Next.js & Tailwind" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 text-white flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <GameHeader />
          <GameBoard />
          <footer className="mt-6 text-sm text-center text-slate-300">
            Built with Next.js · Tailwind · <span className="italic">Memory Game</span>
          </footer>
        </div>
      </div>
    </>
  );
}
