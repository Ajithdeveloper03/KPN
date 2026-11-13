"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X, ZoomIn, ZoomOut } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const handleClose = () => {
    setSelectedImage(null);
    setZoom(1);
  };

  return (
    <section id="about-us" className="relative overflow-hidden bg-slate-50 py-4 md:py-6">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white" />
      </div>

      {/* Desktop Exact Placement Layout */}
      <div className="hidden lg:flex relative w-full max-w-[1600px] mx-auto min-h-[720px] xl:min-h-[780px] z-10 items-center justify-center">
        {/* Left Floating Cards */}
        <div
          onClick={() => setSelectedImage("/images/factory.webp")}
          style={{ position: 'absolute', left: '1.5%', top: '48%', width: '14.5%', maxWidth: '215px', aspectRatio: '3/4' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/factory.webp" fill quality={60} sizes="250px" alt="Teal industrial factory shed with roller shutter doors and concrete plinth" className="object-cover" loading="lazy" />
        </div>
        <div
          onClick={() => setSelectedImage("/images/goat1.webp")}
          style={{ position: 'absolute', left: '16.5%', top: '15%', width: '13.5%', maxWidth: '195px', aspectRatio: '4/5' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/goat1.webp" fill quality={60} sizes="250px" alt="Elevated goat farm shed with green-and-white cladding amid coconut palms" className="object-cover" loading="lazy" />
        </div>
        <div
          onClick={() => setSelectedImage("/images/terrace.webp")}
          style={{ position: 'absolute', left: '32.5%', top: '3%', width: '12.5%', maxWidth: '175px', aspectRatio: '1/1' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/terrace.webp" fill quality={60} sizes="250px" alt="Worker installing a red terrace roofing shed on a building" className="object-cover" loading="lazy" />
        </div>

        {/* Right Floating Cards */}
        <div
          onClick={() => setSelectedImage("/images/animal1.webp")}
          style={{ position: 'absolute', right: '32.5%', top: '3%', width: '12.5%', maxWidth: '175px', aspectRatio: '1/1' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/animal1.webp" fill quality={60} sizes="250px" alt="Interior walkway of an animal shed with green slatted flooring and mesh pens" className="object-cover" loading="lazy" />
        </div>
        <div
          onClick={() => setSelectedImage("/images/goat3.webp")}
          style={{ position: 'absolute', right: '16.5%', top: '15%', width: '13.5%', maxWidth: '195px', aspectRatio: '4/5' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/goat3.webp" fill quality={60} sizes="250px" alt="Two-storey elevated goat shed with a slatted-floor loading ramp" className="object-cover" loading="lazy" />
        </div>
        <div
          onClick={() => setSelectedImage("/images/mate1.webp")}
          style={{ position: 'absolute', right: '1.5%', top: '48%', width: '14.5%', maxWidth: '215px', aspectRatio: '3/4' }}
          className="rounded-[2rem] xl:rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl shiny-hover hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 border-white/60 bg-white"
        >
          <Image src="/images/mate1.webp" fill quality={60} sizes="250px" alt="Slatted plastic flooring walkway inside an animal shed with red aisle and green pens" className="object-cover" loading="lazy" />
        </div>

        {/* Central Text Content */}
        <div className="relative z-20 flex flex-col items-center text-center w-full max-w-[800px] mx-auto px-4 pt-44 pb-14">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#f0f2fa] border border-[#d1d7ee] text-[#062088] font-bold text-sm md:text-base mb-5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#062088]"></span>
            About KPN Roofing
          </div>

          <div className="mb-6 flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl xl:text-[40px] font-extrabold text-[#1e2229] leading-[1.28] tracking-tight">
              India&apos;s Trusted Roofing Shed Construction Company for{" "}
              <span className="text-[#062088]">Industrial, Agricultural &amp; Home Projects</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-[720px] mx-auto">
              KPN Roofing Shed designs and builds steel roofing sheds for industrial, agricultural, home, and recreational projects across India, using Apollo-brand steel and an in-house, Coimbatore-manufactured flooring line backed by a{" "}
              <strong className="text-[#1e2229] font-bold">10-year guarantee</strong>.
            </p>
          </div>

          <Link
            id="aboutsection-Link-1"
            href="/about-us/"
            className="inline-flex bg-[#062088] hover:bg-[#041662] text-white font-bold py-3 pl-8 pr-3 rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(6,32,136,0.2)] hover:shadow-[0_15px_35px_rgba(6,32,136,0.3)] hover:scale-105 items-center gap-3 group text-lg"
          >
            More About Us
            <div className="bg-white text-[#062088] w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile / Tablet Layout */}
      <div className="lg:hidden relative w-full flex flex-col items-center z-10 px-6 py-8">
        <div className="flex flex-col items-center text-center w-full max-w-[850px] mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#f0f2fa] border border-[#d1d7ee] text-[#062088] font-bold text-sm md:text-base mb-6 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#062088]"></span>
            About KPN Roofing
          </div>

          <div className="mb-8 flex flex-col gap-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e2229] leading-[1.3] tracking-tight">
              India&apos;s Trusted Roofing Shed Construction Company for{" "}
              <span className="text-[#062088]">Industrial, Agricultural &amp; Home Projects</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-[650px] mx-auto">
              KPN Roofing Shed designs and builds steel roofing sheds for industrial, agricultural, home, and recreational projects across India, using Apollo-brand steel and an in-house, Coimbatore-manufactured flooring line backed by a{" "}
              <strong className="text-[#1e2229] font-bold">10-year guarantee</strong>.
            </p>
          </div>

          <Link
            id="aboutsection-Link-2"
            href="/about-us/"
            className="inline-flex bg-[#062088] hover:bg-[#041662] text-white font-bold py-3 pl-8 pr-3 rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(6,32,136,0.2)] hover:shadow-[0_15px_35px_rgba(6,32,136,0.3)] hover:scale-105 items-center gap-3 group text-lg"
          >
            More About Us
            <div className="bg-white text-[#062088] w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </div>
          </Link>
        </div>

        {/* Mobile Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-[850px]">
          {[
            { src: "/images/factory.webp", alt: "Industrial factory shed" },
            { src: "/images/goat1.webp", alt: "Elevated goat farm shed" },
            { src: "/images/terrace.webp", alt: "Terrace roofing shed" },
            { src: "/images/animal1.webp", alt: "Animal shed interior" },
            { src: "/images/goat3.webp", alt: "Two-storey goat shed" },
            { src: "/images/mate1.webp", alt: "Slatted plastic flooring" }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(item.src)}
              style={{ position: 'relative' }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-md shiny-hover cursor-pointer border border-slate-100 bg-white"
            >
              <Image src={item.src} quality={60} sizes="(max-width: 768px) 50vw, 33vw" alt={item.alt} fill className="object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Zoom Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={handleClose}
        >
          <button id="aboutsection-button-3" className="absolute top-4 right-4 text-white z-[60] bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); handleClose(); }}
          >
            <X size={24} />
          </button>

          <div className="absolute bottom-24 sm:bottom-6 flex gap-4 z-[60]">
            <button id="aboutsection-button-4" className="text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); setZoom(z => Math.max(0.5, z - 0.25)); }}
            >
              <ZoomOut size={24} />
            </button>
            <button id="aboutsection-button-5" className="text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
              onClick={(e) => { e.stopPropagation(); setZoom(z => Math.min(3, z + 0.25)); }}
            >
              <ZoomIn size={24} />
            </button>
          </div>

          <div
            className="relative w-full h-full flex items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease-out' }}
              className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center"
            >
              <img
                src={selectedImage}
                alt="Zoomed"
                className="max-w-full max-h-[90vh] object-contain rounded-xl select-none"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
