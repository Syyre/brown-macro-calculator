import { Button } from "@/components/ui/button";
import Link from "next/link";

// TODO:
// Currently takes values from the query string and calculates maintenance calories. In the future
// we will add a database to store user data and meal plans, and this page will display the user's maintenance calories and meal plans based on their profile. For now, it just calculates maintenance calories based on the query string parameters.
// TODO:
// Add a login page and user authentication. This will allow users to save their data and meal plans, and access them from any device. We will use NextAuth.js for authentication, and store user data in a database (e.g. PostgreSQL or MongoDB).

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center px-6 pt-16 pb-16 md:pt-24">
      {/* <header className="w-full text-center">
        <h1 className="text-5xl font-medium tracking-wide text-[#F8F5EF] md:text-6xl">
          Brown Macro Calculator
        </h1>
      </header> */}

      <section className="mt-16 flex w-full max-w-3xl flex-col items-center text-center md:mt-24">
        <h2 className="text-2xl font-normal leading-tight tracking-wide md:text-3xl">
          Calculate your maintenance calories and discover personalised meal
          plans.
        </h2>
      </section>

      <Button
        className="absolute top-1/2 left-1/2 h-16 w-lg max-w-[calc(100%-3rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#F8F5EF] text-xl text-[#254F3D] hover:bg-[#E0DCD4] hover:text-[#254F3D] md:h-20 md:text-2xl"
        nativeButton={false}
        render={<Link href="/calculator" />}
      >
        Get Started!
      </Button>
    </main>
  );
}
