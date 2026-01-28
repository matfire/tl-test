import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Hi there, looks like you're looking for the events page</h1>
      <Link href="/events">Go there</Link>
    </div>
  );
}
