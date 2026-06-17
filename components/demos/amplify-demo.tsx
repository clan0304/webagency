"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  Play,
  Pause,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Music,
  Disc,
  Volume2,
  Ticket,
  Mail,
} from "lucide-react";

// ── Amplify · Musician / artist demo ─────────────────────────────────────
// Bold dark (violet/rose) artist site. All of its pages (Home / Music / Tour /
// About) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no page switching), so the focus stays on the design. The
// album player (play/pause + active track) stays interactive. No fabricated
// streaming/follower stats, press logos, or named testimonials. Tour date
// listings are part of the design. Artwork is gradient tone blocks (no assets).

type Page = "Home" | "Music" | "Tour" | "About";
const pages: Page[] = ["Home", "Music", "Tour", "About"];

const tracks = [
  { num: "01", title: "Violet Hours", duration: "3:42" },
  { num: "02", title: "Neon Static", duration: "4:11" },
  { num: "03", title: "Ultrawave", duration: "3:58" },
  { num: "04", title: "Cascade (Interlude)", duration: "1:29" },
  { num: "05", title: "Burning Chrome", duration: "4:33" },
  { num: "06", title: "Last Light", duration: "5:02" },
  { num: "07", title: "Signal Fade", duration: "3:47" },
];

const tourDates = [
  { date: "AUG 12", city: "Los Angeles, CA", venue: "Kia Forum" },
  { date: "AUG 16", city: "San Francisco, CA", venue: "Chase Center" },
  { date: "AUG 21", city: "Seattle, WA", venue: "Climate Pledge Arena" },
  { date: "AUG 28", city: "Chicago, IL", venue: "United Center" },
  { date: "SEP 04", city: "New York, NY", venue: "Madison Square Garden" },
  { date: "SEP 10", city: "Boston, MA", venue: "TD Garden" },
  { date: "SEP 17", city: "London, UK", venue: "The O2 Arena" },
  { date: "SEP 24", city: "Paris, FR", venue: "Accor Arena" },
];

const marqueeItems = [
  "NEW ALBUM",
  "VIOLET HOURS",
  "OUT NOW",
  "LOS ANGELES",
  "NEW YORK",
  "LONDON",
  "PARIS",
  "TOKYO",
  "WORLD TOUR 2026",
];

const gallery = [
  { gradient: "from-violet-700 via-violet-900 to-neutral-950" },
  { gradient: "from-rose-700 via-rose-900 to-neutral-950" },
  { gradient: "from-violet-800 via-rose-800 to-neutral-950" },
  { gradient: "from-neutral-700 via-violet-900 to-rose-950" },
  { gradient: "from-rose-800 via-violet-800 to-neutral-950" },
  { gradient: "from-violet-600 via-neutral-800 to-rose-950" },
];

const streamServices = ["Spotify", "Apple Music", "YouTube Music", "Tidal"];

const releases = [
  { title: "Violet Hours", year: "2026", type: "Album", gradient: "from-violet-700 via-fuchsia-900 to-rose-900" },
  { title: "Neon Static", year: "2025", type: "Single", gradient: "from-rose-700 via-violet-900 to-neutral-950" },
  { title: "Cascade", year: "2024", type: "EP", gradient: "from-violet-800 via-neutral-800 to-rose-950" },
];

const Tracklist = ({
  activeTrack,
  setActiveTrack,
}: {
  activeTrack: number | null;
  setActiveTrack: (i: number | null) => void;
}) => (
  <div className="space-y-1">
    {tracks.map((track, i) => (
      <button
        key={i}
        onClick={() => setActiveTrack(activeTrack === i ? null : i)}
        className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all text-left group ${
          activeTrack === i
            ? "bg-violet-600/20 border border-violet-500/30"
            : "hover:bg-neutral-900/60 border border-transparent"
        }`}
      >
        <span className={`font-mono text-xs w-6 shrink-0 ${activeTrack === i ? "text-violet-400" : "text-neutral-500"}`}>
          {activeTrack === i ? <Play size={14} fill="currentColor" className="text-violet-400" /> : track.num}
        </span>
        <span className={`flex-1 font-semibold text-sm tracking-wide ${activeTrack === i ? "text-violet-300" : "text-neutral-200"}`}>
          {track.title}
        </span>
        <span className="font-mono text-xs text-neutral-500 shrink-0">{track.duration}</span>
      </button>
    ))}
  </div>
);

const AlbumArt = () => (
  <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-violet-700 via-fuchsia-900 to-rose-900 shadow-2xl shadow-violet-900/40">
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-28 h-28 rounded-full bg-neutral-950/60 border-2 border-neutral-700/50 flex items-center justify-center">
        <Disc size={48} className="text-violet-300" />
      </div>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent" />
    <div className="absolute bottom-6 left-6">
      <p className="text-neutral-300 text-xs font-bold tracking-widest mb-1">ALBUM</p>
      <p className="text-white text-2xl font-black tracking-tight">Violet Hours</p>
      <p className="text-neutral-400 text-sm">AMPLIFY · 2026</p>
    </div>
  </div>
);

function HomePage({
  go,
  playing,
  setPlaying,
  activeTrack,
  setActiveTrack,
}: {
  go: (p: Page) => void;
  playing: boolean;
  setPlaying: (v: boolean) => void;
  activeTrack: number | null;
  setActiveTrack: (i: number | null) => void;
}) {
  return (
    <>
      {/* HERO */}
      <section className="relative flex flex-col justify-center px-6 md:px-12 pt-16 pb-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-violet-700/20 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-rose-600/15 blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto w-full">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-violet-500/50 bg-violet-500/10 text-violet-300 text-xs font-bold tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            NEW ALBUM OUT NOW
          </div>

          {/* Big display type */}
          <h1 className="font-black leading-none tracking-tighter mb-2">
            <span className="block text-[clamp(4rem,14vw,14rem)] text-neutral-100">VIOLET</span>
            <span className="block text-[clamp(4rem,14vw,14rem)] bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
              HOURS
            </span>
          </h1>

          <p className="text-neutral-400 text-lg md:text-xl font-light tracking-wide mb-10 max-w-lg">
            The long-awaited debut album from <span className="text-neutral-100 font-semibold">AMPLIFY</span> — seven tracks of cinematic, pulse-driven sound.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <button
              onClick={() => setPlaying(!playing)}
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold text-base tracking-wider hover:opacity-90 transition-opacity"
            >
              {playing ? <Pause size={20} /> : <Play size={20} fill="white" />}
              {playing ? "PAUSE" : "PLAY ALBUM"}
            </button>
            <button
              onClick={() => go("Tour")}
              className="flex items-center gap-2 px-8 py-4 rounded-full border border-neutral-700 hover:border-violet-500/60 text-neutral-300 hover:text-violet-300 font-bold text-base tracking-wider transition-colors"
            >
              <Ticket size={18} />
              GET TICKETS
            </button>
          </div>

          {/* Stream pills */}
          <div className="flex items-center gap-2 mb-4">
            <Volume2 size={14} className="text-neutral-500" />
            <span className="text-neutral-500 text-xs tracking-wider">LISTEN ON</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {streamServices.map((svc) => (
              <span
                key={svc}
                className="px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/60 text-neutral-300 text-sm font-medium hover:border-violet-500/60 hover:text-violet-300 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Music size={12} />
                {svc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE BAND */}
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 to-rose-500 py-4">
        <div className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-4 px-6 text-white font-black text-sm tracking-widest whitespace-nowrap">
              {item}
              <span className="text-white/50">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* LATEST RELEASE — ALBUM + TRACKLIST PREVIEW */}
      <section className="px-6 md:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs font-bold tracking-widest mb-3">LATEST RELEASE</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 text-neutral-100">
            TRACKLIST
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <AlbumArt />
            <div>
              <Tracklist activeTrack={activeTrack} setActiveTrack={setActiveTrack} />
              <div className="pt-4">
                <button
                  onClick={() => go("Music")}
                  className="flex items-center gap-2 text-violet-400 text-sm font-bold tracking-wider hover:text-violet-300 transition-colors"
                >
                  VIEW ALL MUSIC <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOUR PREVIEW */}
      <section className="px-6 md:px-12 py-24 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto">
          <p className="text-rose-400 text-xs font-bold tracking-widest mb-3">ON THE ROAD</p>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-12 text-neutral-100">
            WORLD TOUR{" "}
            <span className="bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">2026</span>
          </h2>

          <div className="space-y-0">
            {tourDates.slice(0, 4).map((show, i) => (
              <TourRow key={i} show={show} />
            ))}
          </div>

          <button
            onClick={() => go("Tour")}
            className="mt-10 flex items-center gap-2 text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            <span className="text-sm font-bold tracking-wider">ALL DATES</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </section>

      <FanList />
    </>
  );
}

function MusicPage({
  go,
  playing,
  setPlaying,
  activeTrack,
  setActiveTrack,
}: {
  go: (p: Page) => void;
  playing: boolean;
  setPlaying: (v: boolean) => void;
  activeTrack: number | null;
  setActiveTrack: (i: number | null) => void;
}) {
  return (
    <>
      <section className="px-6 md:px-12 pt-16 pb-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs font-bold tracking-widest mb-3">THE MUSIC</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-neutral-100">
            DISCOGRAPHY
          </h1>
          <p className="text-neutral-400 text-lg max-w-lg">
            Every release from <span className="text-neutral-100 font-semibold">AMPLIFY</span> — start with the new album, then go back to the beginning.
          </p>
        </div>
      </section>

      {/* CURRENT ALBUM + FULL TRACKLIST */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <AlbumArt />
            <button
              onClick={() => setPlaying(!playing)}
              className="mt-6 w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold text-base tracking-wider hover:opacity-90 transition-opacity"
            >
              {playing ? <Pause size={20} /> : <Play size={20} fill="white" />}
              {playing ? "PAUSE" : "LISTEN NOW"}
            </button>
          </div>
          <div>
            <p className="text-violet-400 text-xs font-bold tracking-widest mb-4">7 TRACKS · 26 MIN</p>
            <Tracklist activeTrack={activeTrack} setActiveTrack={setActiveTrack} />
          </div>
        </div>
      </section>

      {/* RELEASES GRID */}
      <section className="px-6 md:px-12 py-24 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto">
          <p className="text-rose-400 text-xs font-bold tracking-widest mb-3">RELEASES</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 text-neutral-100">
            THE CATALOG
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {releases.map((rel, i) => (
              <div key={i} className="group cursor-pointer">
                <div className={`relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br ${rel.gradient}`}>
                  <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                      <Play size={18} fill="white" className="text-white ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-neutral-100 font-bold text-sm tracking-wide">{rel.title}</p>
                    <p className="text-neutral-500 text-xs tracking-wider">{rel.type} · {rel.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STREAM ON */}
      <section className="px-6 md:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs font-bold tracking-widest mb-6">LISTEN EVERYWHERE</p>
          <div className="flex flex-wrap gap-3">
            {streamServices.map((svc) => (
              <span
                key={svc}
                className="px-5 py-3 rounded-full border border-neutral-700 bg-neutral-900/60 text-neutral-300 text-sm font-medium hover:border-violet-500/60 hover:text-violet-300 transition-colors cursor-pointer flex items-center gap-2"
              >
                <Music size={14} />
                {svc}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Gallery go={go} />
    </>
  );
}

function TourPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="px-6 md:px-12 pt-16 pb-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-rose-400 text-xs font-bold tracking-widest mb-3">ON THE ROAD</p>
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter mb-6 text-neutral-100">
            WORLD TOUR{" "}
            <span className="bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">2026</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-lg">
            Twenty-six cities across North America and Europe. Doors at 7 — come early for the support set.
          </p>
        </div>
      </section>

      {/* FULL TOUR LIST */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-6xl mx-auto space-y-0">
          {tourDates.map((show, i) => (
            <TourRow key={i} show={show} />
          ))}
        </div>
      </section>

      {/* TOUR INFO */}
      <section className="px-6 md:px-12 py-24 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto">
          <p className="text-violet-400 text-xs font-bold tracking-widest mb-12">GOOD TO KNOW</p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Doors & set times", body: "Doors open at 7:00 PM. Support act at 8:00, AMPLIFY on at 9:15. Curfews vary by venue." },
              { title: "Tickets & entry", body: "Mobile tickets only — add them to your wallet ahead of time. Bring a valid ID matching the purchaser." },
              { title: "The room", body: "Expect a loud, bright, full-production show. Ear protection and comfortable shoes recommended." },
            ].map((info) => (
              <div key={info.title} className="border-t border-neutral-800 pt-6">
                <h3 className="text-xl font-bold tracking-wide text-neutral-100">{info.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{info.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 text-neutral-100">
            Can&apos;t make a date?
          </h2>
          <p className="text-neutral-400 mb-8">
            Join the fan list and you&apos;ll be first to know when new shows are added near you.
          </p>
          <button
            onClick={() => go("About")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold text-sm tracking-wider hover:opacity-90 transition-opacity"
          >
            ABOUT AMPLIFY <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="px-6 md:px-12 pt-16 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-violet-400 text-xs font-bold tracking-widest mb-3">THE ARTIST</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-neutral-100">
            AMPLIFY
          </h1>
          <p className="text-neutral-400 text-lg leading-relaxed">
            Amplify makes cinematic, pulse-driven electronic music — synth textures, live percussion, and vocals that sit somewhere between a whisper and a roar. <span className="text-neutral-100 font-semibold">Violet Hours</span> is the debut album: seven tracks written over two years between late-night studio sessions and the road.
          </p>
        </div>
      </section>

      {/* BANNER */}
      <section className="px-6 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="relative aspect-[16/7] rounded-3xl overflow-hidden bg-gradient-to-br from-violet-800 via-fuchsia-900 to-rose-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.18),transparent_55%)]" />
          </div>
        </div>
      </section>

      {/* STORY VALUES */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            { title: "Built for the room", body: "Every track is mixed with the live show in mind — made to fill an arena, not just a pair of earbuds." },
            { title: "Written on the road", body: "Most of Violet Hours took shape in green rooms and tour-bus bunks between cities." },
            { title: "Made with the fans", body: "Early demos go out to the fan list first. The people in the room shape the record." },
          ].map((v) => (
            <div key={v.title} className="border-t border-neutral-800 pt-6">
              <h3 className="text-xl font-bold tracking-wide text-neutral-100">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <Gallery go={go} />

      {/* CONTACT / BOOKING */}
      <section className="px-6 md:px-12 py-24 bg-neutral-900/30">
        <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-rose-400 text-xs font-bold tracking-widest mb-3">GET IN TOUCH</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 text-neutral-100">
              BOOKING &amp; PRESS
            </h2>
            <p className="text-neutral-400 max-w-md mb-8">
              For festival booking, press requests, and sync licensing, reach the team directly.
            </p>
            <div className="space-y-4 text-sm">
              <div className="border-t border-neutral-800 pt-4">
                <div className="text-neutral-500 tracking-wider text-xs">BOOKING</div>
                <div className="mt-1 text-neutral-100">booking@amplify.example</div>
              </div>
              <div className="border-t border-neutral-800 pt-4">
                <div className="text-neutral-500 tracking-wider text-xs">PRESS</div>
                <div className="mt-1 text-neutral-100">press@amplify.example</div>
              </div>
              <div className="border-t border-neutral-800 pt-4 flex items-center gap-2 text-neutral-400">
                <MapPin size={14} className="text-neutral-500" />
                Based in Los Angeles · Touring worldwide
              </div>
            </div>
          </div>

          <FanListInline />
        </div>
      </section>
    </>
  );
}

function TourRow({ show }: { show: { date: string; city: string; venue: string } }) {
  return (
    <div className="flex items-center gap-4 md:gap-8 py-5 border-b border-neutral-800/60 group hover:bg-neutral-900/40 px-4 -mx-4 rounded-lg transition-colors">
      <div className="flex items-center gap-2 shrink-0 w-20">
        <Calendar size={12} className="text-neutral-500" />
        <span className="font-mono text-xs font-bold text-violet-400 tracking-wider">{show.date}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <MapPin size={12} className="text-neutral-500 shrink-0" />
          <span className="font-bold text-neutral-100 text-sm md:text-base truncate">{show.city}</span>
        </div>
        <p className="text-neutral-500 text-xs mt-0.5 ml-4 tracking-wide">{show.venue}</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-700 group-hover:border-violet-500/60 group-hover:text-violet-300 text-neutral-400 text-xs font-bold tracking-wider transition-colors shrink-0">
        <Ticket size={12} />
        TICKETS
      </button>
    </div>
  );
}

function Gallery({ go }: { go: (p: Page) => void }) {
  return (
    <section className="px-6 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-violet-400 text-xs font-bold tracking-widest mb-3">VISUALS</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-neutral-100">
              GALLERY
            </h2>
          </div>
          <button
            onClick={() => go("Music")}
            className="hidden sm:flex items-center gap-2 text-neutral-400 hover:text-neutral-100 transition-colors text-sm font-bold tracking-wider"
          >
            MORE MUSIC <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {gallery.map((item, i) => (
            <div
              key={i}
              className={`relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${item.gradient} cursor-pointer group`}
            >
              <div className="absolute inset-0 bg-neutral-950/30 group-hover:bg-neutral-950/10 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <Play size={18} fill="white" className="text-white ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-bold tracking-wider">PLAY VIDEO</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FanListInline() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-900/60 via-fuchsia-950 to-rose-900/40 border border-violet-700/30 p-6 sm:p-10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-violet-600/20 blur-[80px]" />
      </div>
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Mail size={16} className="text-violet-400" />
          <span className="text-violet-400 text-xs font-bold tracking-widest">FAN LIST</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 text-neutral-100">
          JOIN THE INNER CIRCLE
        </h2>
        <p className="text-neutral-400 mb-8 max-w-md text-base">
          First access to tickets, exclusive drops, and behind-the-scenes content. No spam — just signal.
        </p>
        {subscribed ? (
          <div className="flex items-center gap-3 text-violet-300 font-bold tracking-wider">
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            YOU&apos;RE IN. WELCOME TO THE CIRCLE.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full bg-neutral-950/60 border border-neutral-700 text-neutral-100 placeholder-neutral-600 text-sm focus:outline-none focus:border-violet-500 transition-colors"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold text-sm tracking-wider hover:opacity-90 transition-opacity shrink-0"
            >
              JOIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function FanList() {
  return (
    <section className="px-6 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        <FanListInline />
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-neutral-900/40 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-400/80">
        {name}
      </span>
    </div>
  );
}

export function AmplifyDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  // The album player stays interactive.
  const [playing, setPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState<number | null>(null);
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: (
      <HomePage
        go={go}
        playing={playing}
        setPlaying={setPlaying}
        activeTrack={activeTrack}
        setActiveTrack={setActiveTrack}
      />
    ),
    Music: (
      <MusicPage
        go={go}
        playing={playing}
        setPlaying={setPlaying}
        activeTrack={activeTrack}
        setActiveTrack={setActiveTrack}
      />
    ),
    Tour: <TourPage go={go} />,
    About: <AboutPage go={go} />,
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased overflow-x-hidden">
      {/* NAV (visual only) */}
      <nav className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800/50">
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          <span className="text-xl font-black tracking-widest bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">
            AMPLIFY
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider text-neutral-400">
            {pages.map((p) => (
              <span key={p}>{p.toUpperCase()}</span>
            ))}
          </div>
          <span className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white text-sm font-bold tracking-wider">
            LISTEN NOW
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Music" />
          {pageEls.Music}
          <PageDivider name="Tour" />
          {pageEls.Tour}
          <PageDivider name="About" />
          {pageEls.About}
        </>
      )}

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-12 border-t border-neutral-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
            <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">
              AMPLIFY
            </span>
            <div className="flex flex-wrap gap-6 text-sm font-medium tracking-wider text-neutral-500">
              {pages.map((p) => (
                <span key={p}>{p.toUpperCase()}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 border-t border-neutral-800/40">
            <p className="text-neutral-600 text-xs tracking-wider">
              &copy; 2026 AMPLIFY. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-6 text-xs text-neutral-600 tracking-wider">
              <span>MUSIC</span>
              <span>TOUR</span>
              <span>CONTACT</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
