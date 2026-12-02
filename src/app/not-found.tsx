import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-6 py-24">
      <h1 className="font-serif text-4xl">这一页不在图志里。</h1>
      <Link href="/" className="mt-6 inline-block font-ui text-sm text-garnet underline">
        回到首页
      </Link>
    </main>
  );
}
