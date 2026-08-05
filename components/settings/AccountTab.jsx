"use client";

import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Shield,
  Link2,
  AlertTriangle,
  Camera,
  Save,
} from "lucide-react";
import { PROFILE_STORAGE_KEY } from "@/lib/settingsData";
import { clearProjectData } from "@/lib/persistence";

const DEFAULT_PROFILE = {
  nickname: "만두웹 사용자",
  email: "user@example.com",
  avatarUrl: "",
};

const SOCIAL_ACCOUNTS = [
  { id: "naver", label: "네이버", connected: false, color: "text-green-400" },
  { id: "kakao", label: "카카오", connected: false, color: "text-yellow-400" },
  { id: "google", label: "Google", connected: true, color: "text-blue-400" },
];

export default function AccountTab() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [saved, setSaved] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  const handleSaveProfile = () => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirm !== "계정삭제") return;
    clearProjectData();
    localStorage.removeItem(PROFILE_STORAGE_KEY);
    localStorage.removeItem("mandooweb_support_tickets");
    Object.keys(localStorage)
      .filter((k) => k.startsWith("mandooweb_settings_api_"))
      .forEach((k) => localStorage.removeItem(k));
    setShowDeleteModal(false);
    setDeleteConfirm("");
    alert("계정 및 로컬 데이터가 삭제되었습니다. (데모)");
    window.location.reload();
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h2 className="text-lg font-bold text-white">계정 및 프로필 관리</h2>
        <p className="text-sm text-gray-400 mt-1">
          회원 정보와 보안 설정을 관리합니다.
        </p>
      </div>

      {/* 프로필 */}
      <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <User size={16} className="text-orange-400" />
          회원 정보 수정
        </h3>

        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt="프로필"
                className="w-full h-full object-cover"
              />
            ) : (
              <User size={28} className="text-gray-500" />
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
              <Camera size={16} className="text-white" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = URL.createObjectURL(file);
                  setProfile((p) => ({ ...p, avatarUrl: url }));
                }}
              />
            </label>
          </div>
          <p className="text-xs text-gray-500">
            이미지를 클릭하여 프로필 사진을 변경하세요.
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block">닉네임</label>
            <input
              value={profile.nickname}
              onChange={(e) =>
                setProfile((p) => ({ ...p, nickname: e.target.value }))
              }
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 mb-1 block">
              이메일 주소
            </label>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSaveProfile}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
        >
          <Save size={14} />
          {saved ? "저장 완료" : "프로필 저장"}
        </button>
      </section>

      {/* 보안 */}
      <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Shield size={16} className="text-blue-400" />
          계정 보안
        </h3>

        <div className="space-y-3">
          <p className="text-xs text-gray-400">비밀번호 변경</p>
          <input
            type="password"
            placeholder="현재 비밀번호"
            value={passwordForm.current}
            onChange={(e) =>
              setPasswordForm((p) => ({ ...p, current: e.target.value }))
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
          />
          <input
            type="password"
            placeholder="새 비밀번호"
            value={passwordForm.next}
            onChange={(e) =>
              setPasswordForm((p) => ({ ...p, next: e.target.value }))
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
          />
          <input
            type="password"
            placeholder="새 비밀번호 확인"
            value={passwordForm.confirm}
            onChange={(e) =>
              setPasswordForm((p) => ({ ...p, confirm: e.target.value }))
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
          />
          <button
            type="button"
            onClick={() =>
              alert("비밀번호 변경은 백엔드 연동 후 활성화됩니다.")
            }
            className="text-xs text-gray-400 hover:text-white border border-gray-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            비밀번호 변경
          </button>
        </div>

        <div className="pt-4 border-t border-gray-800 space-y-2">
          <p className="text-xs text-gray-400 flex items-center gap-1.5">
            <Link2 size={12} />
            소셜 연동 계정
          </p>
          {SOCIAL_ACCOUNTS.map((social) => (
            <div
              key={social.id}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-950 border border-gray-800"
            >
              <span className={`text-sm font-medium ${social.color}`}>
                {social.label}
              </span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full ${
                  social.connected
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                    : "bg-gray-800 text-gray-500 border border-gray-700"
                }`}
              >
                {social.connected ? "연동됨" : "미연동"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Danger Zone */}
      <section className="bg-red-950/20 border border-red-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-red-400 flex items-center gap-2">
          <AlertTriangle size={16} />
          위험 구역 (Danger Zone)
        </h3>
        <p className="text-xs text-red-300/80 leading-relaxed">
          계정을 삭제하면 모든 워크시트, API 키, 프로필 데이터가 영구적으로
          파기됩니다. 이 작업은 되돌릴 수 없습니다.
        </p>
        <button
          type="button"
          onClick={() => setShowDeleteModal(true)}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors"
        >
          계정 삭제 및 데이터 영구 파기
        </button>
      </section>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-400" />
              정말 계정을 삭제하시겠습니까?
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              계속하려면 아래 입력란에{" "}
              <strong className="text-red-400">계정삭제</strong>를 입력하세요.
            </p>
            <input
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="계정삭제"
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirm("");
                }}
                className="px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white border border-gray-700 transition-colors"
              >
                취소
              </button>
              <button
                type="button"
                disabled={deleteConfirm !== "계정삭제"}
                onClick={handleDeleteAccount}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-red-600 hover:bg-red-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                영구 삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
