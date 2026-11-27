import { Bell, Bot, CalendarDays, ChartNoAxesCombined, FolderKanban, LayoutDashboard, Menu, MessageCircle, Search, User, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { avatars } from "../../data/mockData";
import { useApp } from "../../context/AppContext";
import type { Page } from "../../types";

const nav: { page: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { page: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { page: "projects", label: "Projects", icon: FolderKanban },
  { page: "tasks", label: "Tasks", icon: CalendarDays },
  { page: "chats", label: "Chats", icon: MessageCircle },
  { page: "meetings", label: "Meetings", icon: CalendarDays },
  { page: "reports", label: "Reports", icon: ChartNoAxesCombined },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { state, setPage, toasts } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-dvh bg-[#f6f8fa] text-[#000712]">
      <header className="sticky top-0 z-30 flex h-[72px] items-center gap-5 border-b border-slate-200 bg-white px-[clamp(18px,4.5vw,64px)]">
        <button className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
        <button onClick={() => setPage("dashboard")} className="shrink-0 text-xl font-medium tracking-tight">Collabspace</button>
        <nav className="hidden items-center rounded-full bg-slate-50 p-1 lg:flex">
          {nav.map((item) => <button key={item.page} onClick={() => setPage(item.page)} className={`rounded-full px-4 py-2 text-xs transition ${state.page === item.page ? "bg-[#0866ff] text-white shadow-sm" : "hover:bg-white"}`}>{item.label}</button>)}
        </nav>
        <label className="ml-auto hidden h-9 w-[205px] items-center gap-2 rounded-full bg-slate-50 px-3 md:flex">
          <Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" className="w-full bg-transparent text-sm outline-none" />
        </label>
        <button onClick={() => setPage("ai")} className={`rounded-full p-2 hover:bg-slate-100 ${state.page === "ai" ? "text-blue-600" : ""}`} aria-label="Ask AI"><Bot size={19} /></button>
        <button onClick={() => alert("You’re all caught up.")} className="relative rounded-full p-2 hover:bg-slate-100" aria-label="Notifications"><Bell size={19} /><span className="absolute right-1 top-1 size-2 rounded-full bg-red-500" /></button>
        <button onClick={() => setPage("profile")} className="flex items-center gap-2 text-right">
          <span className="hidden text-xs sm:block"><strong className="block">{state.profile.name}</strong>{state.profile.role}</span>
          <img src={avatars[0]} className="size-8 rounded-full object-cover" alt="" />
        </button>
      </header>
      {mobileOpen && <aside className="fixed inset-0 z-50 bg-white p-6 md:hidden">
        <div className="mb-10 flex justify-between text-xl font-medium">Collabspace<button onClick={() => setMobileOpen(false)}><X /></button></div>
        <nav className="space-y-2">{[...nav, { page: "ai" as Page, label: "Ask AI", icon: Bot }, { page: "profile" as Page, label: "Profile", icon: User }].map((item) => <button key={item.page} onClick={() => { setPage(item.page); setMobileOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl p-4 ${state.page === item.page ? "bg-blue-600 text-white" : "hover:bg-slate-100"}`}><item.icon size={20} />{item.label}</button>)}</nav>
      </aside>}
      <main className="animate-page min-h-[calc(100dvh-72px)]">{children}</main>
      <div className="fixed bottom-5 right-5 z-50 space-y-2">{toasts.map((toast) => <div key={toast.id} className="rounded-xl bg-slate-900 px-5 py-3 text-sm text-white shadow-xl">{toast.message}</div>)}</div>
    </div>
  );
}
