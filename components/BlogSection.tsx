"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { posts } from "@/lib/blog";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const images = ["/dashbaord-v1.png", "/parent-portal.png", "/teachers-v1.png"];
const imageAlts = ["TuitionSpace dashboard overview", "Parent portal view", "Teacher management view"];

const articles = posts.slice(0, 3).map((post, i) => ({
  date: post.date,
  category: post.category,
  title: post.title,
  description: post.description,
  image: images[i],
  imageAlt: imageAlts[i],
  href: `/blog/${post.slug}`,
}));

const ArticleCard = ({ article, isLast, isMobile }: { article: (typeof articles)[0]; isLast: boolean; isMobile: boolean }) => (
  <Link
    href={article.href}
    style={{
      flex: isMobile ? "none" : 1,
      width: isMobile ? "100%" : undefined,
      display: "flex", flexDirection: "column",
      borderRight: !isMobile && !isLast ? "1px solid #e8e8e8" : "none",
      borderBottom: isMobile && !isLast ? "1px solid #e8e8e8" : "none",
      textDecoration: "none", color: "inherit", transition: "background-color 0.2s ease",
    }}
    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#fafafa")}
    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "24px 24px 16px" }}>
      <span style={{ fontSize: "12px", color: "rgba(0,0,0,0.4)", fontWeight: 400 }}>{article.date}</span>
      <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #e8e8e8", borderRadius: "999px", padding: "3px 10px", backgroundColor: "#fbf9f7" }}>
        <span style={{ fontSize: "11px", fontWeight: 500, color: "rgba(0,0,0,0.45)" }}>{article.category}</span>
      </div>
    </div>

    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16 / 9", margin: "0 24px", borderRadius: "8px", flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: "-20px", backgroundImage: "url(/bg-v1.jpeg)", backgroundSize: "cover", backgroundPosition: "center", filter: "blur(10px)", transform: "scale(1.08)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: GRAIN_URL, backgroundRepeat: "repeat", backgroundSize: "200px 200px", opacity: 0.07, pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.15)", pointerEvents: "none", zIndex: 1 }} />
      <img src={article.image} alt={article.imageAlt} style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>

    <div style={{ padding: "20px 24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: isMobile ? "17px" : "20px", fontWeight: 600, lineHeight: 1.35, letterSpacing: "-0.015em", color: "#0d0d0d" }}>
        {article.title}
      </h3>
      <p style={{ margin: "0 0 28px", fontSize: "13px", lineHeight: 1.65, color: "rgba(0,0,0,0.5)", fontWeight: 400, flex: 1 }}>
        {article.description}
      </p>
      <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 500, color: "#0d0d0d", borderBottom: "1px solid #0d0d0d", paddingBottom: "2px", width: "fit-content" }}>
        Read Article
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </Link>
);

const BlogSection = () => {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "#f7f5f2", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease }}
          style={{ background: "#ffffff", border: "1px solid #e8e8e8", overflow: "hidden" }}
        >
          {/* Header */}
          <div style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid #e8e8e8", display: "flex", flexDirection: "column", gap: isMobile ? "28px" : "140px" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #e8e8e8", borderRadius: "999px", padding: "5px 14px", backgroundColor: "#fbf9f7" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "rgba(0,0,0,0.45)" }}>Blog</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? "16px" : "40px" }}>
              <h2 style={{ margin: 0, fontSize: isMobile ? "30px" : "52px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                <span style={{ color: "#0d0d0d" }}>Insights for</span>
                <br />
                <span style={{ color: "rgba(13,13,13,0.3)" }}>tuition centres.</span>
              </h2>
              <p style={{ margin: 0, fontSize: isMobile ? "14px" : "18px", lineHeight: 1.65, color: "rgba(0,0,0,0.5)", fontWeight: 400, maxWidth: isMobile ? "100%" : "420px", textAlign: isMobile ? "left" : "right", flexShrink: 0 }}>
                Practical guides on running a smarter, more efficient tuition centre — from admin to growth.
              </p>
            </div>
          </div>

          {/* Article cards */}
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            {articles.map((article, i) => (
              <ArticleCard key={article.href} article={article} isLast={i === articles.length - 1} isMobile={isMobile} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
