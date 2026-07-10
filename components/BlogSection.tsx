"use client";

import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/useIsMobile";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const groups = [
  {
    title: "First jobs",
    description: "If you have no formal CV yet, Entryspaces helps you build one from real evidence instead of empty boxes.",
    image: "/dashbaord-v1.png",
  },
  {
    title: "Career change",
    description: "If your past work sounds mismatched on paper, the app helps reposition it for where you want to go next.",
    image: "/parent-portal.png",
  },
  {
    title: "Return to work",
    description: "If confidence is low and your story feels messy, Entryspaces helps you rebuild it into something clearer and more credible.",
    image: "/teachers-v1.png",
  },
];

const GroupCard = ({ group, isLast, isMobile }: { group: (typeof groups)[0]; isLast: boolean; isMobile: boolean }) => (
  <div
    style={{
      flex: isMobile ? "none" : 1,
      width: isMobile ? "100%" : undefined,
      display: "flex",
      flexDirection: "column",
      borderRight: !isMobile && !isLast ? "1px solid var(--border)" : "none",
      borderBottom: isMobile && !isLast ? "1px solid var(--border)" : "none",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "24px 24px 16px" }}>
      <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "3px 10px", backgroundColor: "var(--bg-chip)" }}>
        <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--text-muted)" }}>Use Case</span>
      </div>
    </div>

    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16 / 9", margin: "0 24px", borderRadius: "8px", flexShrink: 0 }}>
      <img src={group.image} alt={group.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>

    <div style={{ padding: "20px 24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: isMobile ? "17px" : "20px", fontWeight: 600, lineHeight: 1.35, letterSpacing: "-0.015em", color: "var(--text-heading)" }}>
        {group.title}
      </h3>
      <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.65, color: "var(--text-body)", fontWeight: 400, flex: 1 }}>
        {group.description}
      </p>
    </div>
  </div>
);

const BlogSection = () => {
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "var(--bg-primary)", paddingTop: "32px" }}>
      <div className="mx-auto px-2 md:px-2" style={{ maxWidth: "1380px" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden" }}
        >
          <div style={{ padding: isMobile ? "28px 20px" : "40px 48px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: isMobile ? "28px" : "140px" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "999px", padding: "5px 14px", backgroundColor: "var(--bg-chip)" }}>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-muted)" }}>Who It's For</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "flex-end", justifyContent: "space-between", gap: isMobile ? "16px" : "40px" }}>
              <h2 style={{ margin: 0, fontSize: isMobile ? "30px" : "52px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                <span style={{ color: "var(--text-heading)" }}>Different routes.</span>
                <br />
                <span style={{ color: "rgba(245,247,250,0.34)" }}>One workspace.</span>
              </h2>
              <p style={{ margin: 0, fontSize: isMobile ? "14px" : "18px", lineHeight: 1.65, color: "var(--text-body)", fontWeight: 400, maxWidth: isMobile ? "100%" : "440px", textAlign: isMobile ? "left" : "right", flexShrink: 0 }}>
                The product adapts to different kinds of job seekers and different kinds of jobs instead of forcing everyone into one polished template.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            {groups.map((group, i) => (
              <GroupCard key={group.title} group={group} isLast={i === groups.length - 1} isMobile={isMobile} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
