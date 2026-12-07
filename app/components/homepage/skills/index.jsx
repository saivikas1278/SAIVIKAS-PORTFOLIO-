"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";
import { RiTerminalLine } from "react-icons/ri";
import { MotionReveal } from "../../helper/reveal";

const CODE_SNIPPETS = {
  Python: {
    file: "rag_pipeline.py",
    code: `import fitz  # PyMuPDF
import chromadb

def query_study_notes(pdf_path: str, question: str) -> dict:
    doc = fitz.open(pdf_path)
    chunks = [{"page": i + 1, "text": p.get_text("text")} for i, p in enumerate(doc)]
    col = chromadb.Client().get_or_create_collection("notes")
    res = col.query(query_texts=[question], n_results=3)
    return {"citations": res["metadatas"], "chunks": res["documents"]}`,
  },
  FastAPI: {
    file: "main.py",
    code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="AI PDF Study Assistant API")

class QueryRequest(BaseModel):
    doc_id: str
    question: str

@app.post("/api/v1/ask")
async def ask_document(payload: QueryRequest):
    if not payload.question.strip():
        raise HTTPException(status_code=400, detail="Empty query")
    return await rag_engine.answer_with_citations(payload.doc_id, payload.question)`,
  },
  "Gemini / RAG": {
    file: "grounded_answer.py",
    code: `def generate_cited_answer(context_chunks: list, query: str) -> str:
    context = "\\n".join(f"[Page {c['page']}] {c['text']}" for c in context_chunks)
    prompt = f"""Answer strictly from context with [Page X] citations.
Context: {context}
Question: {query}"""
    return gemini_client.models.generate_content(
        model="gemini-2.5-flash", contents=prompt
    ).text`,
  },
  React: {
    file: "LedgerDashboard.jsx",
    code: `import { useMemo } from "react";

export default function LedgerDashboard({ transactions }) {
  const balance = useMemo(
    () => transactions.reduce((acc, tx) => acc + tx.amount, 0),
    [transactions]
  );
  return (
    <section className="rounded-2xl border border-[#a855f7]/25 bg-[#12101b] p-6">
      <span className="font-mono text-xs text-[#a855f7]">// LIVE LEDGER</span>
      <h3 className="text-2xl font-bold text-white">₹{balance.toLocaleString()}</h3>
    </section>
  );
}`,
  },
  "Next JS": {
    file: "app/page.tsx",
    code: `import { getGitHubTelemetry } from "@/lib/github";
import ProjectsGrid from "@/components/ProjectsGrid";

export const revalidate = 3600;

export default async function PortfolioPage() {
  const telemetry = await getGitHubTelemetry("saivikas1278");
  return <ProjectsGrid repos={telemetry.featuredRepos} />;
}`,
  },
  "Node JS": {
    file: "orders.controller.js",
    code: `router.post("/api/orders", async (req, res) => {
  const { items, userId } = req.body;
  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: "Cart cannot be empty" });
  }
  const order = await OrderModel.create({ userId, items, status: "CONFIRMED" });
  return res.status(201).json({ orderId: order._id, status: order.status });
});`,
  },
  TypeScript: {
    file: "scheduler.types.ts",
    code: `export interface TimeSlot {
  day: "MON" | "TUE" | "WED" | "THU" | "FRI";
  period: number;
  roomId: string;
  facultyId: string;
}

export const hasConflict = (a: TimeSlot, b: TimeSlot): boolean =>
  a.day === b.day && a.period === b.period &&
  (a.roomId === b.roomId || a.facultyId === b.facultyId);`,
  },
  Kotlin: {
    file: "StreakCard.kt",
    code: `@Composable
fun StreakCheckInButton(isDone: Boolean, onToggle: () -> Unit) {
    val haptic = LocalHapticFeedback.current
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = if (isDone) Color(0xFFA855F7) else Color(0xFF12101B),
        modifier = Modifier.clickable {
            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
            onToggle()
        }
    ) { /* Zero-freeze binary execution */ }
}`,
  },
  Docker: {
    file: "docker-compose.yml",
    code: `services:
  backend:
    build: ./backend
    ports: ["8000:8000"]
    volumes: ["chroma_data:/app/chroma_db"]
  frontend:
    build: ./frontend
    ports: ["5173:5173"]
    depends_on: [backend]`,
  },
  PostgreSQL: {
    file: "ledger_schema.sql",
    code: `CREATE TABLE team_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id),
  amount NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
  },
  MongoDB: {
    file: "product.schema.js",
    code: `const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, index: true },
  price: { type: Number, required: true, min: 0 },
  inStock: { type: Boolean, default: true }
}, { timestamps: true });`,
  },
  "Scikit-Learn": {
    file: "role_allocator.py",
    code: `from xgboost import XGBClassifier
from scipy.optimize import linear_sum_assignment
import shap

model = XGBClassifier(n_estimators=200, max_depth=5).fit(X_train, y_roles)
shap_values = shap.TreeExplainer(model).shap_values(X_test)
row_ind, col_ind = linear_sum_assignment(workload_cost_matrix)`,
  },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("languages");
  const [selectedSkill, setSelectedSkill] = useState("Python");
  const [showMobileCode, setShowMobileCode] = useState(false);

  const currentCategory =
    skillCategories.find((cat) => cat.id === activeCategory) || skillCategories[0];

  const currentSnippet =
    CODE_SNIPPETS[selectedSkill] || {
      file: `${selectedSkill.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.spec`,
      code: `// ${selectedSkill} — Verified production capability\n// Applied across Full-Stack, AI, & Systems builds.\n\nconst stackReady = true;`,
    };

  return (
    <section id="skills" className="py-6 lg:py-10 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
              Technical Stack
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              Skills &amp; Live Code Studio
            </h2>
          </div>
          <p className="text-xs text-[#a1a1aa]">
            Select a domain or tap any skill to preview architecture snippets
          </p>
        </div>
      </MotionReveal>

      {/* Sliding Category Tabs */}
      <div className="flex overflow-x-auto max-w-full gap-2 pb-1 mb-5 scrollbar-hide">
        {skillCategories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                if (cat.items[0]) setSelectedSkill(cat.items[0].name);
              }}
              className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer border shrink-0 ${
                isActive
                  ? "text-white border-[#a855f7]"
                  : "bg-[#12101b] border-white/[0.08] text-[#a1a1aa] hover:border-[#a855f7]/45 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-domain-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#a855f7] shadow-[0_0_20px_-4px_rgba(168,85,247,0.55)]"
                />
              )}
              <span className="relative z-10">{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Compact Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 glass-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="grid grid-cols-3 gap-2.5 sm:gap-3"
            >
              {currentCategory.items.map((item) => {
                const img = skillsImage(item.iconKey);
                const isSelected = selectedSkill === item.name;
                return (
                  <motion.button
                    key={item.name}
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    onMouseEnter={() => setSelectedSkill(item.name)}
                    onClick={() => {
                      setSelectedSkill(item.name);
                      setShowMobileCode(true);
                    }}
                    className={`flex flex-col items-start p-3 rounded-2xl border text-left transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#a855f7]/15 border-[#a855f7] shadow-[0_0_22px_-6px_rgba(168,85,247,0.45)]"
                        : "bg-white/[0.03] border-white/[0.07] hover:border-[#a855f7]/40 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div className="h-7 w-7 sm:h-8 sm:w-8 relative flex items-center justify-center rounded-lg bg-white/[0.05] p-1 border border-white/[0.08]">
                        {img?.src ? (
                          <Image
                            src={img.src}
                            alt={item.name}
                            width={24}
                            height={24}
                            className="object-contain max-h-full max-w-full"
                          />
                        ) : (
                          <span className="text-[10px] font-bold text-[#e9d5ff]">
                            {item.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-[#a855f7] animate-pulse" />
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white truncate w-full">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#a1a1aa] truncate w-full hidden sm:block">
                      {item.note}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {["REST APIs", "ChromaDB", "Supabase", "Vercel", "Postman", "JIRA", "TDD"].map(
                (extra) => (
                  <span
                    key={extra}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-[#a1a1aa]"
                  >
                    {extra}
                  </span>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowMobileCode((p) => !p)}
              className="lg:hidden text-xs font-semibold text-[#e9d5ff] underline shrink-0 cursor-pointer"
            >
              {showMobileCode ? "Hide Code" : "View Code"}
            </button>
          </div>
        </div>

        {/* Code Sandbox */}
        <div
          className={`lg:col-span-5 rounded-3xl border border-white/[0.1] bg-[#0b0912] flex-col overflow-hidden min-h-[240px] lg:h-[310px] ${
            showMobileCode ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between bg-[#07060b]">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#a855f7]" />
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-200">
              <RiTerminalLine className="text-[#a855f7]" size={14} />
              <span>{currentSnippet.file}</span>
            </div>

            <span className="text-[11px] font-medium text-[#e9d5ff]">{selectedSkill}</span>
          </div>

          <div className="p-4 flex-1 font-mono text-[11px] sm:text-xs overflow-auto bg-[#0b0912] text-zinc-300">
            <AnimatePresence mode="wait">
              <motion.pre
                key={selectedSkill}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                className="leading-relaxed select-text"
              >
                <code className="block whitespace-pre">
                  {currentSnippet.code.split("\n").map((line, idx) => (
                    <div
                      key={idx}
                      className="flex hover:bg-[#a855f7]/10 px-2 rounded -mx-2 transition-colors"
                    >
                      <span className="text-zinc-600 select-none w-5 inline-block text-right pr-2.5 shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-zinc-200">{line}</span>
                    </div>
                  ))}
                </code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
