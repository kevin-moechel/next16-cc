import { Suspense } from "react";

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function DelayedContent({ params }: { params: Promise<{ slug: string }> }) {
  "use cache";

  const { slug } = await params;
  await sleep(1000);
  return (
    <p className="max-w-lg text-lg leading-8 text-zinc-400">
      This content was delayed by 1 second. Slug: {slug ?? "unknown"}.
    </p>
  );
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <>
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-zinc-50">
        Dynamic Page
      </h1>
      <Suspense fallback={<div className="text-lg text-zinc-400">Loading...</div>}>
        <DelayedContent params={params} />
      </Suspense>
    </>
  );
}

