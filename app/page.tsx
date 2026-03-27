import { CalculatorCard } from "@/components/CalculatorCard";

export default function Home() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center bg-[#fafafa] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.12),transparent)]"
        aria-hidden
      />
      <header className="relative z-10 mb-10 max-w-xl text-center sm:mb-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          TranslateCalc
        </h1>
        <p className="mt-2 text-base text-zinc-500 sm:text-lg">
          Instant translation price estimation
        </p>
      </header>
      <main className="relative z-10 flex w-full flex-1 flex-col items-center">
        <CalculatorCard />
      </main>
    </div>
  );
}
