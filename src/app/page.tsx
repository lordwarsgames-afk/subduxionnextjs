'use client'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 text-white">
      <img
        src="/subduxion.png"
        alt="Subduxion logo"
        className="mb-6 h-28 w-28 object-contain"
      />
      <h1 className="text-3xl font-semibold">
        Welkom bij <span className="text-blue-500">Subduxion</span>
      </h1>
      <p className="mt-2 text-sm opacity-80">
        Jouw interne AI-assistentomgeving
      </p>
      <a
        href="/chat"
        className="mt-6 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
      >
        Start chat
      </a>
    </main>
  )
}
