import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-semibold border border-orange-500/20">
          <Sparkles size={14} />
          <span>Spec-Driven Development Platform for Cursor</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          AI 코딩의 방황을 끝내는 가장 완벽한 방법,
          <br />
          <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
            만두웹(mandooweb)
          </span>
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
          기획부터 프론트엔드 레이아웃, 백엔드 스키마까지 클릭 몇 번으로
          조립하고, Cursor가 한 번에 이해할 수 있는 풀스택 스펙 패키지를 손에
          쥐어보세요.
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/planning"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-orange-500/20"
          >
            <span>작업하기 (Workspace)</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3 hover:border-gray-700 transition-all">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="text-lg font-bold text-white">스마트 기획 워크시트</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            로컬 폴더를 연동하고 명령어로 외부 API 및 개발자 센터 가이드를
            호출하여 완벽한 기획서를 작성합니다.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3 hover:border-gray-700 transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="text-lg font-bold text-white">프론트엔드 캔버스</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            컴포넌트를 드래그해 배치하고 위치값과 이벤트 메모를 지정해 JSON
            스펙으로 추출합니다.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3 hover:border-gray-700 transition-all">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="text-lg font-bold text-white">원클릭 AI 패키징</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            기획서, UI 명세, DB 스키마, 환경변수 템플릿을 묶어 Cursor에 곧바로
            주입합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
