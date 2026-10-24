import { Fragment } from "react";
import { LogoMark } from "@/components/logo-mark";
import { LoremGenerator } from "@/components/lorem-generator";
import { cn } from "@/lib/utils";

const TITLE = ["Fyllnadstext,", "bryggd i Sverige."];

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <section className="gutter pt-16 pb-12 md:pt-24 md:pb-16">
          {/* The logo rises first, then the title's lines. */}
          <div
            data-word
            className="mb-8 flex justify-center text-brand md:mb-10"
          >
            <span className="inline-block">
              <LogoMark className="size-12 md:size-16" />
            </span>
          </div>
          <h1 className="mx-auto max-w-6xl text-center text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl xl:text-8xl">
            {TITLE.map((line, i) => (
              <TitleLine
                key={line}
                text={line}
                line={i + 1}
                className={i === TITLE.length - 1 ? "text-brand" : undefined}
              />
            ))}
          </h1>
          <div
            data-follow
            style={{ "--after": TITLE.length + 2 } as React.CSSProperties}
            className="mx-auto mt-6 max-w-xl text-center md:mt-8"
          >
            <p className="text-lg text-balance text-muted-foreground md:text-xl">
              En lorem ipsum-generator med svenska bokstäver, åäö och en
              hälsosam dos öl. Välj ord, meningar eller stycken, så fixar
              Kumpsum resten.
            </p>
          </div>
        </section>

        <section className="gutter pb-24 md:pb-32">
          <LoremGenerator />
        </section>
      </main>

      <footer className="gutter pb-6">
        <div className="flex flex-col gap-3 border-t pt-5 text-sm text-muted-foreground md:flex-row md:justify-between md:pt-6">
          <p>
            Skål! 🍻 Inspirerad av{" "}
            <a
              href="https://www.kumpan.se"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              kumpan.se
            </a>
          </p>
          <p>
            Finns även i terminalen:{" "}
            <code className="text-foreground">npx kumpsum</code>
          </p>
        </div>
      </footer>
    </>
  );
}

// ponytail: --line is the forced line, not the visual one; kumpan.se's LineReveal measures wrapped lines if a line ever wraps badly.
function TitleLine({
  text,
  line,
  className,
}: {
  text: string;
  line: number;
  className?: string;
}) {
  return (
    <span className={cn("block", className)}>
      {text.split(" ").map((word, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static title, words never reorder
        <Fragment key={i}>
          {/* Clip with a little bottom padding so descenders aren't cut off. */}
          <span
            data-word
            style={{ "--line": line } as React.CSSProperties}
            className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
          >
            <span className="inline-block">{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
