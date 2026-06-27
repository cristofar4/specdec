import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden text-center container-px">
      <div className="absolute inset-0 blueprint-grid opacity-30" aria-hidden />
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6 text-[clamp(4rem,16vw,12rem)] font-bold leading-none text-gradient-steel">
        404
      </h1>
      <p className="mt-4 max-w-md text-lg text-concrete-2">
        This page is still on the drawing board. Let&apos;s get you back to solid ground.
      </p>
      <div className="mt-10 flex gap-4">
        <Button href="/" arrow>
          Back home
        </Button>
        <Button href="/projects" variant="ghost" arrow>
          View projects
        </Button>
      </div>
    </section>
  );
}
