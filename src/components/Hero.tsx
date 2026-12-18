"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { fleet } from "@/data/catalog";

const slides = fleet.slice(0, 3);
export function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="DriveX inicio">
      Drive<span>X</span>
    </a>
  );
}
export function Hero() {
  const [index, setIndex] = useState(0);
  const [open, toggle] = useState(false);
  const reduce = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const car = slides[index];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        prevent: (node) => node.tagName === "DIALOG",
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.from(".intro-item", {
        opacity: 0,
        y: 26,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.to(".scene", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: hero.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 34,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 97%", once: true },
        });
      });
      return () => lenis.destroy();
    });
    return () => mm.revert();
  }, []);
  return (
    <header ref={hero} id="inicio">
      <div className="scene">
        <AnimatePresence initial={false}>
          <motion.div
            key={car.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.7 }}
          >
            <Image
              src={"/autos/" + car.id + ".jpg"}
              alt={car.name}
              fill
              sizes="100vw"
              priority
              unoptimized
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="wrap">
        <div className="bar flex items-center justify-between">
          <Brand />
          <nav className={open ? "expanded" : ""} onClick={() => toggle(false)}>
            <a href="#inicio">Inicio</a>
            <a href="#flota">Nuestra flota</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#preguntas">Preguntas frecuentes</a>
          </nav>
          <a className="outline-btn" href="#cotizar">
            Cotizar ahora <ArrowUpRight size={17} />
          </a>
          <button
            className="hamburger"
            aria-label="Menú"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div className="hero-content">
          <div className="eyebrow intro-item">
            <MapPin size={15} /> Lima, Perú
          </div>
          <h1 className="intro-item">
            Tu destino.
            <br />
            <em>Tu ritmo.</em>
          </h1>
          <p className="intro-item">
            Alquiler de autos premium en Lima.
            <br />
            Elige tu vehículo y dónde recibirlo.
          </p>
          <a href="#flota" className="gold intro-item">
            Explorar flota <ArrowUpRight size={20} />
          </a>
        </div>
        <div className="controls flex items-center gap-3">
          <div aria-live="polite">
            <small>
              0{index + 1} <span>/ 03</span>
            </small>
            <div>{car.name}</div>
          </div>
          <button
            aria-label="Auto anterior"
            onClick={() => setIndex((index + 2) % 3)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            aria-label="Auto siguiente"
            onClick={() => setIndex((index + 1) % 3)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
