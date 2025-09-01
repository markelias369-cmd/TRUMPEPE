import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Copy, Menu, X, Twitter, Globe, Telegram, Lock, Shield, PieChart as PieIcon, Rocket, Wallet, Sun, Moon, ExternalLink, CheckCircle } from "lucide-react";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import Image from "next/image";

// ---------- CONFIG ----------
const CONTRACT_ADDRESS = "0xYOURCONTRACTADDRESS"; // replace when ready
const DEX_LINK = "https://dex.example.com/trumpepe"; // replace with actual
const CHART_LINK = "https://dexscreener.com/yourpair"; // replace with actual
const TELEGRAM_LINK = "https://t.me/trumpepe"; // replace with actual
const TWITTER_LINK = "https://x.com/trumpepe"; // replace with actual
const WEBSITE_TAGLINE = "The fun‑loving frog with a rocket hat";

const tokenomicsData = [
  { name: "Liquidity", value: 45 },
  { name: "Community", value: 25 },
  { name: "Marketing", value: 15 },
  { name: "CEX/Reserves", value: 10 },
  { name: "Team", value: 5 },
];

// ---------- HELPERS ----------
const useDarkMode = () => {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);
  const toggle = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };
  return { dark, toggle };
};

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>{children}</section>
);

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

// ---------- APP ----------
export default function TRUMPEPE() {
  const { dark, toggle } = useDarkMode();
  const [open, setOpen] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      alert("Contract address copied!");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 dark:from-slate-950 dark:to-slate-900 dark:text-slate-100">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-slate-950/70">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-2xl shadow">
                🐸
              </div>
              <div className="leading-tight">
                <div className="text-lg font-extrabold tracking-tight">TRUMPEPE</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{WEBSITE_TAGLINE}</div>
              </div>
            </a>
            <nav className="hidden items-center gap-6 md:flex">
              <a className="hover:opacity-80" href="#about">About</a>
              <a className="hover:opacity-80" href="#tokenomics">Tokenomics</a>
              <a className="hover:opacity-80" href="#how">How to Buy</a>
              <a className="hover:opacity-80" href="#roadmap">Roadmap</a>
              <a className="hover:opacity-80" href="#faq">FAQ</a>
              <Button size="sm" onClick={() => window.open(DEX_LINK, "_blank")}>Buy Now</Button>
              <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
                {dark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
              </Button>
            </nav>
            <div className="md:hidden flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
                {dark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
              </Button>
              <Button variant="outline" size="icon" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5"/></Button>
            </div>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <Section id="home" className="relative overflow-hidden">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Meet <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">TRUMPEPE</span>
              </motion.h1>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                A community‑first meme coin where vibes, transparency, and security come standard. No promises, no guarantees — just memes, community, and responsible fun.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" onClick={() => window.open(DEX_LINK, "_blank")}>
                  <Rocket className="mr-2 h-5 w-5"/> Buy on DEX
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.open(CHART_LINK, "_blank")}>
                  <PieIcon className="mr-2 h-5 w-5"/> View Chart
                </Button>
                <Button variant="ghost" size="lg" onClick={copyAddress}>
                  <Copy className="mr-2 h-5 w-5"/> Copy Address
                </Button>
              </div>
              <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                Contract: <code className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">{CONTRACT_ADDRESS}</code>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <Button variant="secondary" onClick={() => window.open(TWITTER_LINK, "_blank")}><Twitter className="mr-2 h-4 w-4"/> X (Twitter)</Button>
                <Button variant="secondary" onClick={() => window.open(TELEGRAM_LINK, "_blank")}><Telegram className="mr-2 h-4 w-4"/> Telegram</Button>
                <Button variant="secondary" onClick={() => window.open("#", "_blank")}><Globe className="mr-2 h-4 w-4"/> Docs</Button>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
              <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/9b9eb074-0598-496c-aedd-f62d4cc698f5.png"
                  alt="TRUMPEPE meme"
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Shield className="h-4 w-4"/> Renounced ownership • LP locked • CA verified (placeholders)
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Other sections remain unchanged... */}
    </div>
  );
}
