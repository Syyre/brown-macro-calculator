import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { isActivityLevel, isGender, maintenanceCalories } from "@/lib/calories";

type SearchParams = PageProps<"/results">["searchParams"];

function toPositiveNumber(value: string | string[] | undefined) {
  if (typeof value !== "string" || value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function MaintenanceCalories({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const age = toPositiveNumber(params.age);
  const weight = toPositiveNumber(params.weight);
  const height = toPositiveNumber(params.height);
  const { gender, activity } = params;

  if (
    age === null ||
    weight === null ||
    height === null ||
    !isGender(gender) ||
    !isActivityLevel(activity)
  ) {
    return (
      <>
        <h2 className="text-2xl font-normal tracking-wide md:text-3xl">
          We couldn&apos;t calculate your calories
        </h2>
        <p className="mt-4 text-lg">
          Some details were missing or invalid. Please go back and fill in every
          field.
        </p>
      </>
    );
  }

  const calories = Math.round(
    maintenanceCalories({ age, weight, height, gender, activity }),
  );

  return (
    <>
      <h2 className="text-2xl font-normal tracking-wide md:text-3xl">
        Your maintenance calories
      </h2>
      <p className="mt-6 text-6xl font-semibold text-[#E5A65A] md:text-7xl">
        {calories.toLocaleString("en-GB")}
      </p>
      <p className="mt-2 text-xl md:text-2xl">kcal / day</p>
    </>
  );
}

export default function Results({ searchParams }: PageProps<"/results">) {
  return (
    <main className="relative flex min-h-screen flex-col items-center px-6 pt-16 pb-16 md:pt-24">
      <section className="mt-16 flex flex-col items-center text-center md:mt-24">
        <Suspense
          fallback={
            <h2 className="text-2xl font-normal tracking-wide md:text-3xl">
              Calculating…
            </h2>
          }
        >
          <MaintenanceCalories searchParams={searchParams} />
        </Suspense>
      </section>

      <Button
        className="mt-20 h-16 w-lg max-w-[calc(100%-3rem)] rounded-xl bg-[#F8F5EF] text-xl text-[#254F3D] hover:bg-[#E0DCD4] hover:text-[#254F3D] md:h-20 md:text-2xl"
        nativeButton={false}
        render={<Link href="/calculator" />}
      >
        Back to calculator
      </Button>
    </main>
  );
}
