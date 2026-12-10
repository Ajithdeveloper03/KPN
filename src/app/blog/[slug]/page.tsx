import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import QuoteButton from "@/components/QuoteButton";
import TableOfContents from "@/components/TableOfContents";
import BlogFAQ from "@/components/BlogFAQ";

export async function generateStaticParams() {
  return [
    { slug: "goat-farm-shed-design" }
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "goat-farm-shed-design") {
    return {
      title: "Goat Farm Shed Design: Types, Cost & Construction Guide",
      description:
        "Compare goat farm shed designs, space needs, roofing, flooring and cost per sq.ft. Plan a durable goat shed with KPN Roofing Sheds.",
      keywords: [
        "goat farm shed design",
        "goat shed construction",
        "goat farm shed in India",
        "goat farm roofing",
        "goat shed manufacturers",
        "goat farm infrastructure",
      ],
      alternates: {
        canonical: "https://kpnroofingsheds.com/blog/goat-farm-shed-design/",
      },
      openGraph: {
        title: "Goat Farm Shed Design: Types, Cost & Construction Guide",
        description:
          "Compare goat farm shed designs, space needs, roofing, flooring and cost per sq.ft. Plan a durable goat shed with KPN Roofing Sheds.",
        url: "https://kpnroofingsheds.com/blog/goat-farm-shed-design/",
        type: "article",
        images: [
          {
            url: "https://kpnroofingsheds.com/images/blog/goat-farm-shed-design-guide.jpg",
            alt: "Goat farm shed design featuring an elevated steel structure, green and white metal roofing, open ventilation and goats inside the shed by KPN Roofing Sheds.",
          },
        ],
      },
    };
  }

  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${title} | KPN Roofing Shed`,
    description: "Read expert insights on roofing shed construction, industrial sheds, and agricultural sheds from KPN Roofing Shed.",
    alternates: {
      canonical: `https://kpnroofingsheds.com/blog/${slug}/`,
    },
  };
}

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post = null;

  if (slug === "goat-farm-shed-design") {
    post = {
      title: "Goat Farm Shed Design: Types, Cost & Construction Guide",
      content: `
        <h2 id="introduction" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">1</span>Introduction</h2>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">A good goat farm shed design keeps your goats dry, comfortable and easy to manage. Goat farming is a growing business in India, and the shed is one of the first investments a farmer makes. This guide covers shed types, space, roofing, flooring and cost, so you can plan before you build.</p>

        <h2 id="why-proper-goat-farm-shed-important" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">2</span>Why Is a Proper Goat Farm Shed Important?</h2>
        <ul class="space-y-4 mb-8 bg-[#f8f9fc] p-8 rounded-2xl border border-slate-100">
          <li class="flex items-start gap-3"><span class="text-[#ee0000] mt-1 font-bold">✓</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Weather protection:</strong> Shields goats from heavy rain and direct sun.</span></li>
          <li class="flex items-start gap-3"><span class="text-[#ee0000] mt-1 font-bold">✓</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Ventilation:</strong> Fresh air helps remove heat, moisture and odour.</span></li>
          <li class="flex items-start gap-3"><span class="text-[#ee0000] mt-1 font-bold">✓</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Hygiene:</strong> Good flooring and drainage make daily cleaning easier.</span></li>
          <li class="flex items-start gap-3"><span class="text-[#ee0000] mt-1 font-bold">✓</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Management:</strong> Separate areas help you feed and monitor different groups.</span></li>
        </ul>

        <h2 id="types-of-goat-farm-shed-designs" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">3</span>Types of Goat Farm Shed Designs</h2>
        <img src="/images/blog/types-of-goat-farm-shed-designs.jpg" alt="Different types of goat farm shed designs including elevated goat shed, open shelter shed, closed shed, single-slope shed, double-slope gable shed, and portable mobile shed by KPN Roofing Sheds." class="w-full max-w-[850px] h-auto object-cover rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] my-8" />
        <div class="overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
          <table class="w-full text-left border-collapse bg-white text-[15px]">
            <thead>
              <tr class="bg-[#062088] text-white">
                <th class="py-4 px-5 font-bold">Shed Type</th>
                <th class="py-4 px-5 font-bold">Best For</th>
                <th class="py-4 px-5 font-bold">Advantage</th>
                <th class="py-4 px-5 font-bold">Keep in Mind</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Elevated</td><td class="py-3.5 px-5">Rainy or damp areas</td><td class="py-3.5 px-5">Waste and water drain below</td><td class="py-3.5 px-5">Higher initial cost</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Open shelter</td><td class="py-3.5 px-5">Hot, dry areas</td><td class="py-3.5 px-5">Natural airflow</td><td class="py-3.5 px-5">Needs rain and wind protection</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Closed</td><td class="py-3.5 px-5">Windy or colder areas</td><td class="py-3.5 px-5">Better cover</td><td class="py-3.5 px-5">Ventilation must be planned</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Single-slope</td><td class="py-3.5 px-5">Small farms</td><td class="py-3.5 px-5">Simple roof</td><td class="py-3.5 px-5">Needs enough roof height</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Double-slope (gable)</td><td class="py-3.5 px-5">Medium and large farms</td><td class="py-3.5 px-5">Good drainage and airflow</td><td class="py-3.5 px-5">More roofing work</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Portable</td><td class="py-3.5 px-5">Flexible land use</td><td class="py-3.5 px-5">Can be moved</td><td class="py-3.5 px-5">Suits small herds</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-much-space-does-each-goat-need" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">4</span>How Much Space Does Each Goat Need?</h2>
        <div class="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-sm max-w-[520px]">
          <table class="w-full text-left border-collapse bg-white text-[15px]">
            <thead>
              <tr class="bg-[#062088] text-white">
                <th class="py-4 px-5 font-bold">Goat Group</th>
                <th class="py-4 px-5 font-bold">Covered Space (approx.)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Kid</td><td class="py-3.5 px-5">4 sq.ft</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Adult goat</td><td class="py-3.5 px-5">10 sq.ft</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Buck</td><td class="py-3.5 px-5">20 sq.ft</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">These are general guidelines. Space varies with breed, age and rearing method, so check with a local veterinarian. Leave extra room for feeding, walking and future growth.</p>

        <h2 id="things-to-consider-before-goat-shed-construction" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">5</span>Things to Consider Before Goat Shed Construction</h2>
        <img src="/images/blog/things-to-consider-goat-shed-construction.jpg" alt="KPN Roofing Shed goat farm construction guide featuring a modern elevated green and white goat shed with proper ventilation, spacious housing, a durable roofing structure, and goats in a tropical farm setting." class="w-full max-w-[850px] h-auto object-cover rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] my-8" />
        <ol class="space-y-4 mb-8 bg-[#f8f9fc] p-8 rounded-2xl border border-slate-100 list-none">
          <li class="flex items-start gap-3"><span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#062088] text-white text-sm font-bold shrink-0 mt-0.5">1</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Location:</strong> Choose raised, well-drained land with easy access.</span></li>
          <li class="flex items-start gap-3"><span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#062088] text-white text-sm font-bold shrink-0 mt-0.5">2</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Direction and ventilation:</strong> An east-west length is generally preferred to reduce direct heat.</span></li>
          <li class="flex items-start gap-3"><span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#062088] text-white text-sm font-bold shrink-0 mt-0.5">3</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Goat farm roofing:</strong> Pick durable sheets that suit your local climate, with enough height for airflow.</span></li>
          <li class="flex items-start gap-3"><span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#062088] text-white text-sm font-bold shrink-0 mt-0.5">4</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Flooring and drainage:</strong> Avoid water stagnation inside and around the shed.</span></li>
          <li class="flex items-start gap-3"><span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#062088] text-white text-sm font-bold shrink-0 mt-0.5">5</span><span class="text-[17px] leading-[1.7] text-slate-700 font-medium"><strong>Layout:</strong> Plan separate pens for kids, pregnant does, bucks and sick goats.</span></li>
        </ol>

        <h2 id="slatted-flooring-for-better-drainage" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">6</span>Slatted Flooring for Better Drainage</h2>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">Slatted floors have small gaps that let urine and droppings fall through, so the standing area stays drier and cleaner. Check that the gaps suit your goats' hoof size, especially for kids, and clean the space below regularly. KPN makes its own slatted floor mat in Coimbatore from virgin raw material.</p>

        <h2 id="goat-farm-shed-cost-per-sqft" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">7</span>Goat Farm Shed Cost per Sq.ft</h2>
        <div class="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-sm max-w-[460px]">
          <table class="w-full text-left border-collapse bg-white text-[15px]">
            <thead>
              <tr class="bg-[#062088] text-white">
                <th class="py-4 px-5 font-bold">Model</th>
                <th class="py-4 px-5 font-bold">Price per sq.ft</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700 font-medium">
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Basic</td><td class="py-3.5 px-5 font-bold text-[#062088]">₹599</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">MS</td><td class="py-3.5 px-5 font-bold text-[#062088]">₹699</td></tr>
              <tr class="hover:bg-slate-50"><td class="py-3.5 px-5 font-bold text-[#111]">Premium</td><td class="py-3.5 px-5 font-bold text-[#062088]">₹799</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">The minimum project size is 1,440 sq.ft in Tamil Nadu and 2,400 sq.ft in other states. Contact us for a quotation based on your site and requirements.</p>

        <h2 id="about-kpn-roofing-sheds" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">8</span>About KPN Roofing Sheds</h2>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-4 font-medium">Among goat shed manufacturers, KPN Roofing Sheds builds sheds customised to your land and herd size.</p>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-4 font-medium">The company has 13+ years of experience and 1,000+ projects. Sheds carry a 10-year warranty, and the slatted flooring has a 3-year replacement warranty and 10-year guarantee.</p>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">Explore our <a href="/services/agriculture-animal-husbandry-sheds/goat-farm-shed/" class="text-[#062088] font-bold underline hover:text-[#ee0000] transition-colors">goat farm shed builders page</a> and <a href="/services/agriculture-animal-husbandry-sheds/" class="text-[#062088] font-bold underline hover:text-[#ee0000] transition-colors">agriculture shed solutions</a>.</p>

        <h2 id="conclusion" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">9</span>Conclusion</h2>
        <p class="text-[17px] leading-[1.8] text-slate-600 mb-6 font-medium">The right shed depends on your climate, herd size and budget. Plan ventilation, flooring and space first, and your goat farm infrastructure will be easier to manage for years. Planning a goat farm shed in India? <a href="/contact/" class="text-[#062088] font-bold underline hover:text-[#ee0000] transition-colors">Contact KPN Roofing Sheds</a> or call <a href="tel:+919788770786" class="text-[#062088] font-bold underline hover:text-[#ee0000] transition-colors">+91 97887 70786</a>.</p>

        <h2 id="faqs" class="text-2xl md:text-3xl font-extrabold text-[#111] mt-12 mb-6 flex items-center gap-3"><span class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ee0000]/10 text-[#ee0000] text-lg shrink-0">10</span>Frequently Asked Questions</h2>
        <div id="faq-mount-point"></div>
      `,
      faqs: [
        {
          question: "What is the best goat farm shed design?",
          answer: "It depends on climate and budget. An elevated shed with a gable roof is a popular choice in rainy or humid areas.",
        },
        {
          question: "How much does a goat farm shed cost per sq.ft?",
          answer: "At KPN, it is ₹599 (basic), ₹699 (MS) and ₹799 (premium) per sq.ft.",
        },
        {
          question: "How much space does one goat need?",
          answer: "As a general guide, an adult goat needs about 10 sq.ft of covered space, a kid 4 sq.ft and a buck 20 sq.ft.",
        },
        {
          question: "Which roofing is suitable for a goat shed?",
          answer: "Metal roofing sheets are commonly used because they are durable. Plan insulation or extra roof height in hot regions.",
        },
        {
          question: "Can a goat farm shed be customised?",
          answer: "Yes. Size, layout, roofing and flooring can be planned around your land and herd.",
        },
      ],
      image: "/images/blog/goat-farm-shed-design-guide.jpg",
      imageAlt: "Goat farm shed design featuring an elevated steel structure, green and white metal roofing, open ventilation and goats inside the shed by KPN Roofing Sheds.",
      author: "KPN Roofing Sheds",
      created_at: "2026-12-10T00:00:00.000Z",
      read_time: "6 min read",
      category: "Guides",
    };
  } else {
    // Fallback placeholder for any other slug
    post = {
      title: "Post Not Found",
      content: '<p class="text-xl leading-relaxed text-slate-600 mb-8 font-medium">This blog post could not be found.</p>',
      image: "/images/terrace.webp",
      imageAlt: "Post Not Found",
      author: "KPN Engineering Team",
      created_at: new Date().toISOString(),
      read_time: "1 min read",
      category: "General",
    };
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#111] selection:bg-[#ffcc00] selection:text-[#111] flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "image": "https://kpnroofingsheds.com" + post.image,
            "author": {
              "@type": "Organization",
              "name": post.author
            },
            "publisher": {
              "@type": "Organization",
              "name": "KPN Roofing Shed",
              "logo": {
                "@type": "ImageObject",
                "url": "https://kpnroofingsheds.com/images/logo.webp"
              }
            },
            "datePublished": post.created_at
          })
        }}
      />
      <main className="flex-grow pb-20">

        {/* Article Hero: Modern Split Layout */}
        <section className="bg-slate-900 w-full pt-32 pb-12">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
              
              {/* Left: Metadata and Title */}
              <div>
                <Link id="page-Link-112" href="/blog/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#ee0000] hover:text-[#ff3333] transition-colors mb-8 uppercase tracking-widest"
                >
                  <ArrowLeft size={16} /> Back to Blog
                </Link>
                
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-[#ee0000]/20 text-[#ff3333] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-slate-400">
                    <Clock size={16} /> {post.read_time}
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-8">
                  {post.title}
                </h1>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 border border-slate-700">
                    <User size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white">{post.author}</h4>
                    <span className="text-sm text-slate-400 font-medium flex items-center gap-1.5">
                      <Calendar size={14} />{" "}
                      {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Featured Image */}
              <div className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-800/40 group">
                <Image
                  src={post.image || "/images/placeholder.webp"}
                  alt={post.imageAlt || post.title}
                  fill sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
              
            </div>
          </div>
        </section>

        {/* Content Wrapper */}
        <article className="max-w-[1400px] mx-auto px-6 border-t border-slate-200 pt-16">
          <div className="flex flex-col lg:flex-row gap-16 items-start">

            {/* Main Content (Left) */}
            <div className="w-full lg:w-[68%]">
              
              {/* Share Buttons */}
              <div className="flex items-center gap-3 mb-10 pb-10 border-b border-slate-200">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider hidden sm:block mr-4">
                  Share Article
                </span>
                <button id="page-button-113" className="w-11 h-11 rounded-full bg-[#f8f9fc] border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" /></svg>
                </button>
                <button id="page-button-114" className="w-11 h-11 rounded-full bg-[#f8f9fc] border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2] transition-all shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </button>
                <button id="page-button-115" className="w-11 h-11 rounded-full bg-[#f8f9fc] border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </button>
              </div>

              {/* Dynamic Content Injection */}
              {post.content.split('<div id="faq-mount-point"></div>').map((part: string, index: number, array: string[]) => (
                <React.Fragment key={index}>
                  <div
                    className="prose prose-lg max-w-none prose-headings:text-[#111] prose-a:text-[#062088] prose-a:font-bold hover:prose-a:text-[#ee0000] prose-strong:text-[#111]"
                    dangerouslySetInnerHTML={{ __html: part }}
                  />
                  {/* Inject the FAQ component in the middle split */}
                  {index === 0 && array.length > 1 && post.faqs && (
                    <BlogFAQ faqs={post.faqs} />
                  )}
                </React.Fragment>
              ))}

              {/* Tags & Bottom CTA */}
              <div className="mt-16 pt-10 border-t border-slate-200">
                <div className="bg-[#f8f9fc] rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-100 shadow-sm">
                  <div>
                    <h4 className="text-2xl font-bold text-[#111] mb-2">Ready to build your shed?</h4>
                    <p className="text-slate-500 font-medium text-lg">Talk to our experts for a transparent quotation.</p>
                  </div>
                  <QuoteButton className="bg-[#ee0000] text-white px-8 py-4 rounded-full font-bold text-lg hover:-translate-y-1 hover:shadow-lg transition-all whitespace-nowrap" />
                </div>
              </div>
            </div>

            {/* Sidebar (Right) */}
            <div className="w-full lg:w-[30%] lg:sticky lg:top-32 self-start pt-8 lg:pt-0">
              <TableOfContents />
            </div>

          </div>
        </article>
      </main>
    </div>
  );
}
