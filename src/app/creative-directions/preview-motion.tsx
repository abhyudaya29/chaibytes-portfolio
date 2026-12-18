"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Patch } from "@lucasmarkes/hairline/react";
import {
  motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
} from "framer-motion";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function SmoothPreview() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    function sync() {
      lenis?.destroy();
      lenis = preference.matches ? undefined : new Lenis({
        autoRaf: true,
        lerp: 0.15,
        anchors: true,
      });
    }

    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return null;
}

// Adapted from Animate UI's Magnetic primitive for an anchor on this preview.
export function HeroLink({ href, children, magnetic = false }: {
  href: string;
  children: ReactNode;
  magnetic?: boolean;
}) {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 24 });
  const y = useSpring(rawY, { stiffness: 220, damping: 24 });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (!magnetic || reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - left - width / 2;
    const dy = event.clientY - top - height / 2;
    const range = Math.hypot(width, height) / 2;
    const factor = Math.max(0, 1 - Math.hypot(dx, dy) / range) * 0.24;
    rawX.set(dx * factor);
    rawY.set(dy * factor);
  }

  function reset() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div className="cb-preview__action" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={magnetic && !reduced ? { x, y } : undefined}>
        <Link href={href} className="cb-preview__cta" onFocus={reset}>
          {children}<ArrowUpRight aria-hidden="true" />
        </Link>
      </motion.div>
    </div>
  );
}

export function PatchBay() {
  const currentPort = useRef(0);
  const readout = useRef<HTMLSpanElement>(null);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -12, ArrowDown: 12 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const port = (currentPort.current + step + 24) % 24;
    currentPort.current = port;

    // Patch's two rows are projected diagonally within its 400 × 320 viewBox.
    const column = port % 12;
    const horizontalGap = column < 6 ? 0 : 8.48;
    const lowerRowOffset = port < 12 ? 0 : 22.73;
    const viewX = 106.1 + column * 15.91 + horizontalGap;
    const viewY = 97.1 + (viewX - 106.1) / 2 + lowerRowOffset;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.dispatchEvent(new PointerEvent("pointermove", {
      clientX: left + viewX * width / 400,
      clientY: top + viewY * height / 320,
      pointerType: "mouse",
    }));
  }

  return (
    <figure className="cb-patch">
      <div className="cb-patch__field">
        <Image
          className="cb-patch__still"
          src="/creative-directions/patch-bay.svg"
          alt=""
          width={400}
          height={320}
          unoptimized
        />
        <Patch
          className="cb-patch__figure"
          theme="light"
          intensity={0.72}
          role="group"
          tabIndex={0}
          label="Interactive patch bay. Use the arrow keys to select a port."
          onKeyDown={onKeyDown}
          onBlur={(event) => event.currentTarget.dispatchEvent(
            new PointerEvent("pointerleave", { pointerType: "mouse" }),
          )}
          onRead={(text) => {
            if (readout.current) readout.current.textContent = text === "rest" ? "" : text;
          }}
        />
      </div>
      <span ref={readout} className="sr-only" aria-live="polite" />
      <figcaption>
        <span>Signal patch bay</span>
        <span>Explore the connections</span>
      </figcaption>
    </figure>
  );
}

const calls = [
  {
    label: "Book",
    input: "Can I book a visit?",
    intent: "Appointment request",
    output: "Offer slots",
    waveform: "1,2,5,12,7,23,19,8,12,24,33,21,4,9,14,28,9,5,15,22,32,36,15,9,15,19,6,12,5,2",
  },
  {
    label: "Transfer",
    input: "Can I speak to your team?",
    intent: "Human handoff",
    output: "Transfer call",
    waveform: "1,4,8,7,22,27,12,3,8,13,7,31,36,23,14,6,17,31,13,5,9,32,18,14,21,15,14,6,2,1",
  },
  {
    label: "Pay",
    input: "I’d like to make a payment",
    intent: "Payment request",
    output: "Open payment flow",
    waveform: "2,6,18,28,32,21,11,14,8,17,14,4,20,29,35,31,15,10,15,18,12,17,11,27,21,8,13,5,3,1",
  },
];

export function VoiceWorkflow() {
  const [choice, setChoice] = useState<number | null>(null);
  const selected = choice ?? 0;
  const reduced = useReducedMotion();
  const call = calls[selected];
  const stages = [
    ["Transcript", call.input],
    ["Intent", call.intent],
    ["Action", call.output],
  ];

  return (
    <figure className="cb-trace">
      <figcaption className="cb-trace__header">
        <Link href="/products/vaidya">Vaidya <ArrowUpRight aria-hidden="true" /></Link>
        <span>Sample call flow</span>
      </figcaption>
      <div className="cb-trace__body">
        <div className="cb-trace__input">
          <svg aria-hidden="true" viewBox="0 0 180 46" preserveAspectRatio="none">
            {call.waveform.split(",").map((value, index) => {
              const amplitude = Number(value) / 2;
              return <line key={index} x1={3 + index * 6} x2={3 + index * 6} y1={23 - amplitude} y2={23 + amplitude} />;
            })}
          </svg>
          <div className="cb-trace__choices" role="group" aria-label="Choose a sample call">
            {calls.map((example, index) => (
              <button key={example.label} type="button" aria-pressed={selected === index} onClick={() => setChoice(index)}>
                {example.label}
              </button>
            ))}
          </div>
        </div>
        <ol className="cb-trace__stages" aria-live="polite">
          {stages.map(([label, value], index) => (
            <li key={label}>
              <span className="cb-trace__step">{label}</span>
              <motion.strong
                key={value}
                initial={choice === null || reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: reduced ? 0 : index * 0.08, ease }}
              >
                {value}
              </motion.strong>
              {index < stages.length - 1 && <ArrowRight aria-hidden="true" className="cb-trace__arrow" />}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

export function ProductCapture() {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start 40%", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  return (
    <div className="cb-editorial__repro" ref={frame}>
      <motion.div className="cb-editorial__image" style={reduced ? undefined : { y }}>
        <Image
          src="/creative-directions/trueskin-intake.webp"
          alt="TrueSkin’s clinical registration page with Face Scan, Skin Screening, and Sleep Apnea Risk tools"
          width={1600}
          height={1000}
          sizes="(min-width: 1600px) 900px, (min-width: 760px) 64vw, 94vw"
          preload
        />
      </motion.div>
    </div>
  );
}
