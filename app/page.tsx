export default function Home() {
  return (
    <main className="flex min-h-screen flex-col px-6">
      <header className="pt-12 text-center">
        <h2 className="text-6xl font-medium tracking-wide text-[#F8F5EF]">
          Brown Macro Calculator
        </h2>
      </header>

      {/* Main Content */}
      <section className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-3xl">
          <h2 className="text-3xl font-normal leading-tight tracking-wide ">
            Calculate your maintenance calories and discover personalised meal
            plans.
          </h2>
        </div>
      </section>

      {/* Bottom Button */}
    </main>
  );
}
