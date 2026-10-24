"use client";

import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/button";
import { generate, type Length, type Mode } from "@/lib/lorem";
import { cn } from "@/lib/utils";

const MODES: { value: Mode; label: string }[] = [
  { value: "word", label: "Ord" },
  { value: "sentence", label: "Meningar" },
  { value: "paragraph", label: "Stycken" },
];

const LENGTHS: Length[] = ["short", "medium", "long"];
const LENGTH_LABELS: Record<Length, string> = {
  short: "Kort",
  medium: "Lagom",
  long: "Långt",
};

export function LoremGenerator() {
  const [mode, setMode] = useState<Mode>("paragraph");
  const [lengthIdx, setLengthIdx] = useState(1); // medium
  const [count, setCount] = useState(3);
  const [blocks, setBlocks] = useState<string[]>([]);
  // Bumped on every generation so AnimatePresence treats each result as a new
  // node — that's what drives the exit-then-enter word animation.
  const [genId, setGenId] = useState(0);

  const length = LENGTHS[lengthIdx];

  // Regenerate from an explicit set of options so each control can pass its
  // own freshly-chosen value without waiting for a state round-trip.
  const run = useCallback(
    (opts?: Partial<{ mode: Mode; length: Length; count: number }>) => {
      setBlocks(
        generate({
          mode: opts?.mode ?? mode,
          length: opts?.length ?? length,
          count: opts?.count ?? count,
        })
      );
      setGenId((n) => n + 1);
    },
    [mode, length, count]
  );

  // Seed the first paint on the client. Randomised text can't run during SSR
  // without a hydration mismatch, so it's generated once after mount.
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    setBlocks(generate({ mode, length, count }));
    setGenId((n) => n + 1);
  }, [mode, length, count]);

  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(blocks.join("\n\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const words = blocks.reduce((sum, b) => sum + b.split(" ").length, 0);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Controls */}
      <div className="flex flex-wrap gap-x-10 gap-y-6 md:justify-center">
        <Group label="Vad önskas?">
          {MODES.map((m) => (
            <Chip
              key={m.value}
              active={mode === m.value}
              onClick={() => {
                setMode(m.value);
                run({ mode: m.value });
              }}
            >
              {m.label}
            </Chip>
          ))}
        </Group>

        {/* Length is irrelevant for word mode */}
        <Group
          label="Hur långt?"
          hint={mode === "word" ? "Gäller bara meningar & stycken" : undefined}
        >
          {LENGTHS.map((l, i) => (
            <Chip
              key={l}
              active={mode !== "word" && i === lengthIdx}
              disabled={mode === "word"}
              onClick={() => {
                setLengthIdx(i);
                run({ length: l });
              }}
            >
              {LENGTH_LABELS[l]}
            </Chip>
          ))}
        </Group>

        <Group label="Hur många?">
          <div className="flex items-center rounded-xl bg-muted">
            <StepButton
              label="Färre"
              disabled={count <= 1}
              onClick={() => {
                const c = Math.max(1, count - 1);
                setCount(c);
                run({ count: c });
              }}
            >
              −
            </StepButton>
            <span className="min-w-8 text-center md:text-lg">
              {count}
            </span>
            <StepButton
              label="Fler"
              disabled={count >= 10}
              onClick={() => {
                const c = Math.min(10, count + 1);
                setCount(c);
                run({ count: c });
              }}
            >
              +
            </StepButton>
          </div>
        </Group>
      </div>

      {/* Output */}
      <div className="mt-8 rounded-3xl bg-muted px-5 py-8 md:mt-12 md:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 md:mb-8">
          <p className="text-muted-foreground">{words} ord</p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => run()}>
              Ny text
            </Button>
            <Button onClick={copy} aria-live="polite">
              {copied ? "Kopierat!" : "Kopiera"}
            </Button>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <m.div
            key={genId}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeIn" }}
            className="space-y-4 text-lg leading-relaxed md:text-xl"
          >
            {(() => {
              // Stagger every word across the whole output with a global index.
              // The per-word delay scales to the total word count so the cascade
              // spreads evenly across MAX_STAGGER no matter how long the result
              // is — short results animate quickly, long ones don't drag.
              const MAX_STAGGER = 0.7;
              const step = MAX_STAGGER / Math.max(words - 1, 1);
              let w = 0;
              return blocks.map((block, bi) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: output is fully regenerated each run; blocks may repeat, so index is the stable key
                <p key={bi}>
                  {block.split(" ").map((word, wi) => (
                    <m.span
                      // biome-ignore lint/suspicious/noArrayIndexKey: words regenerate as a set; index is the stable key within a block
                      key={wi}
                      className="inline-block"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      // The site's springy slide-up (kumpan.se's revealItem).
                      transition={{
                        type: "spring",
                        bounce: 0.5,
                        visualDuration: 0.35,
                        delay: w++ * step,
                      }}
                    >
                      {word}&nbsp;
                    </m.span>
                  ))}
                </p>
              ));
            })()}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Group({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset's legend can't sit in a flex row of groups
    <div role="group" aria-label={label}>
      <p className="mb-2.5 text-sm text-muted-foreground md:text-base">
        {label}
        {hint && <span className="opacity-70"> · {hint}</span>}
      </p>
      <div className="flex flex-wrap gap-1.5 md:gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  disabled,
  onClick,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "h-10 rounded-xl px-3.5 text-sm transition-colors md:h-11 md:px-4 md:text-base",
        active
          ? "cursor-pointer bg-brand text-brand-foreground"
          : "cursor-pointer bg-muted hover:bg-foreground/10",
        disabled && "cursor-not-allowed opacity-40 hover:bg-muted"
      )}
    >
      {children}
    </button>
  );
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-10 cursor-pointer items-center justify-center rounded-xl text-xl transition-colors hover:bg-foreground/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent md:size-11"
    >
      {children}
    </button>
  );
}
