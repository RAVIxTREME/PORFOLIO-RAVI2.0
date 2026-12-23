"use client";

import { useEffect, useState } from "react";

type Certificate = {
  title: string;
  provider: string;
  date?: string;
  image: string;    // thumbnail PNG
  pdf: string;      // full certificate PDF
  verify?: string;  // verification link (Credly / Coursera)
};

const certificates: Certificate[] = [
  {
    title: "Power BI for Beginners",
    provider: "Microsoft",
    image: "/certificates/power-bi.png",
    pdf: "/certificates/power-bi.pdf",
    verify:"https://simpli-web.app.link/e/yUzehOpHM8b",
  },
  {
    title: "Introduction to Artificial Intelligence",
    provider: "Simplilearn",
    image: "/certificates/intro-ai.png",
    pdf: "/certificates/intro-ai.pdf",
    verify:"https://simpli.app.link/9aHGxHMJM8b",
  },
  {
    title: "Introduction to Large Language Models",
    provider: "Google Cloud",
    image: "/certificates/intro-llm.png",
    pdf: "/certificates/intro-llm.pdf",
    verify:"https://simpli.app.link/f3Qd0FdQM8b",
  },
  {
    title: "Python for Beginners",
    provider: "Simplilearn",
    date: "December 2026",
<<<<<<< HEAD
    image: "/certificates/python.png",
    pdf: "/certificates/python.pdf",
=======
    image: "/certificates/puthon.png",
    pdf: "/certificates/puthon.pdf",
>>>>>>> main
    verify:"https://simpli-web.app.link/e/vcTkf7xSM8b",
  },
  {
    title: "Introduction to MS Excel",
    provider: "Microsoft",
    image: "/certificates/ms-excel.png",
    pdf: "/certificates/ms-excel.pdf",
    verify:"https://simpli.app.link/0w0x7EePN8b ",
  },
  {
    title: "Data Fundamentals",
    provider: "IBM SkillsBuild",
    date: "December 2026",
    image: "/certificates/data-fundamentals.png",
    pdf: "/certificates/data-fundamentals.pdf",
    verify:"https://www.credly.com/badges/dcdf2953-5ac5-480a-8f79-38f9aa37f0e0/linked_in_profile",
  },
  {
    title: "Web Development Fundamentals",
    provider: "IBM SkillsBuild",
    date: "December 2026",
<<<<<<< HEAD
    image: "/certificates/ibm-web-dev.png",
    pdf: "/certificates/ibm-web-dev.pdf",
=======
    image: "/certificates/ibm_web_dev.png",
    pdf: "/certificates/ibm_web_dev.pdf",
>>>>>>> main
    verify: "https://www.credly.com/badges/6a8dc63d-5ef0-47bf-8389-861998c885a5",
  },
  {
    title: "Build a Free Website with WordPress",
    provider: "Coursera",
    date: "December 2026",
    image: "/certificates/wordpress.png",
    pdf: "/certificates/wordpress.pdf",
    verify: "https://coursera.org/verify/T1KF48W2MYY1",
  },
  {
    title: "GitHub Workflow Mastery",
    provider: "Unstop",
    image: "/certificates/github-mastery.png",
    pdf: "/certificates/github-mastery.pdf",
    verify:"https://unstop.com/certificate-preview/1c4e1042-4f98-4312-b482-1f56ef77d729",
  },
  {
    title: "Python (Basic)",
    provider: "HackerRank",
    date: "December 2026",
    image: "/certificates/hackerrank-python.png",
    pdf: "/certificates/hackerrank-python.pdf",
    verify:"https://www.hackerrank.com/certificates/iframe/336dc9f4e15f",
  },
  {
    title: "Master Git Today",
    provider: "Unstop",
    image: "/certificates/git-upstop.png",
    pdf: "/certificates/git-upstop.pdf",
    verify:"https://unstop.com/certificate-preview/45a89535-cf8b-470e-88ed-87d3abf02aa7",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    provider: "IBM SkillsBuild",
    date: "December 2026",
<<<<<<< HEAD
    image: "/certificates/ibm-ai-fundamentals.png",
    pdf: "/certificates/ibm-ai-fundamentals.pdf",
=======
    image: "/certificates/ibm_ai_fundamentals.png",
    pdf: "/certificates/ibm_ai_fundamentals.pdf",
>>>>>>> main
    verify: "https://www.credly.com/badges/c00ee7ae-12cd-4364-851b-3a100c2ffc3e",
  },
];

export default function CertificateGallery() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "20px",
        }}
      >
        {certificates.map((cert) => (
          <button
            key={cert.title}
            onClick={() => setSelected(cert)}
            style={{
              textAlign: "left",
              background: "#fff",
              border: "1px solid #e5e5e5",
              borderRadius: "14px",
              padding: "12px",
              cursor: "pointer",
            }}
          >
            <img
              src={cert.image}
              alt={cert.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "contain",
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
                marginBottom: "12px",
              }}
            />
            {cert.date && (
              <p style={{ color: "#e11d2e", fontSize: "12px", letterSpacing: "0.1em", margin: "0 0 4px" }}>
                {cert.date.toUpperCase()}
              </p>
            )}
            <h3 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 700 }}>{cert.title}</h3>
            <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>{cert.provider}</p>
          </button>
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "20px",
              maxWidth: "800px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <img
              src={selected.image}
              alt={selected.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3 style={{ margin: "16px 0 4px" }}>{selected.title}</h3>
            <p style={{ color: "#666", margin: "0 0 16px" }}>{selected.provider}</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <a
                href={selected.pdf}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#e11d2e", fontWeight: 600 }}
              >
                View certificate →
              </a>
              {selected.verify && (
                <a
                  href={selected.verify}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#666", fontWeight: 600 }}
                >
                  Verify ↗
                </a>
              )}
              <button
                onClick={() => setSelected(null)}
                style={{ marginLeft: "auto", cursor: "pointer" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}