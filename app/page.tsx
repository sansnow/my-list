import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center text-3xl h-screen overflow-hidden ">
      <h1 className="text-5xl font-semibold">My List</h1>
      <p className="text-muted text-lg w-1/2 text-center">A minimal personal media tracker to organize and keep track of your anime, movies , games and books, all in one place.</p>
      <Link href={"/dashboard"} className="bg-card p-3 rounded">Go to dashboard</Link>
    </div>
  );
}
