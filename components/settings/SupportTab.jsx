"use client";

import { useState } from "react";
import {
  MessageSquare,
  Megaphone,
  BookOpen,
  Send,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { ANNOUNCEMENTS, GUIDE_LINK } from "@/lib/settingsData";

const TAG_STYLES = {
  Release: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  Feature: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Improvement: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
};

export default function SupportTab() {
  const [inquiry, setInquiry] = useState({ title: "", body: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inquiry.title.trim() || !inquiry.body.trim()) return;

    const tickets = JSON.parse(
      localStorage.getItem("mandooweb_support_tickets") || "[]"
    );
    tickets.unshift({
      id: Date.now(),
      ...inquiry,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("mandooweb_support_tickets", JSON.stringify(tickets));

    setSubmitted(true);
    setInquiry({ title: "", body: "", email: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-bold text-white">고객 지원 및 문의</h2>
        <p className="text-sm text-gray-400 mt-1">
          버그 신고, 문의 접수, 공지사항 및 가이드를 확인하세요.
        </p>
      </div>

      {/* 가이드 배너 */}
      <a
        href={GUIDE_LINK.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-orange-500/15 to-amber-500/10 border border-orange-500/25 hover:border-orange-500/50 transition-all group"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <BookOpen size={22} className="text-orange-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white group-hover:text-orange-300 transition-colors">
              {GUIDE_LINK.label}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {GUIDE_LINK.description}
            </p>
          </div>
        </div>
        <ExternalLink
          size={18}
          className="text-orange-400 shrink-0 group-hover:translate-x-0.5 transition-transform"
        />
      </a>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 문의 폼 */}
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MessageSquare size={16} className="text-orange-400" />
            1:1 고객센터 / 버그 신고
          </h3>

          {submitted && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
              <CheckCircle2 size={14} />
              문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-[11px] text-gray-500 mb-1 block">
                답변 받을 이메일 (선택)
              </label>
              <input
                type="email"
                value={inquiry.email}
                onChange={(e) =>
                  setInquiry((p) => ({ ...p, email: e.target.value }))
                }
                placeholder="you@example.com"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-500 mb-1 block">
                제목
              </label>
              <input
                required
                value={inquiry.title}
                onChange={(e) =>
                  setInquiry((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="버그 제목 또는 문의 주제"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-500 mb-1 block">
                내용
              </label>
              <textarea
                required
                rows={5}
                value={inquiry.body}
                onChange={(e) =>
                  setInquiry((p) => ({ ...p, body: e.target.value }))
                }
                placeholder="재현 방법, 스크린샷 설명, 기대 동작 등을 자세히 적어주세요."
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
            >
              <Send size={14} />
              문의 접수하기
            </button>
          </form>
        </section>

        {/* 공지사항 */}
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Megaphone size={16} className="text-amber-400" />
            공지사항 및 업데이트 로그
          </h3>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {ANNOUNCEMENTS.map((item) => (
              <article
                key={item.id}
                className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${TAG_STYLES[item.tag] || TAG_STYLES.Feature}`}
                  >
                    {item.tag}
                  </span>
                  <time className="text-[10px] text-gray-500">{item.date}</time>
                </div>
                <h4 className="text-sm font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
