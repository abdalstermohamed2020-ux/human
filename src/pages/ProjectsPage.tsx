import { Calendar, Download, FileText, MoreVertical, Plus, Search, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge, Button, Card, Field, Modal } from "../components/ui";
import { avatars } from "../data/mockData";
import { useApp } from "../context/AppContext";
import type { Priority, ProjectTab } from "../types";
import { TaskBoard } from "./TasksPage";

export function ProjectsPage() {
  const { state, selectProject, addProject } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", deadline: "2025-12-25", priority: "Medium" as Priority });
  if (state.selectedProject) return <ProjectDetail />;
  const submit = (e: FormEvent) => { e.preventDefault(); if (!form.name.trim()) return; addProject(form.name, form.deadline, form.priority); setModal(false); };
  return <div className="p-[clamp(18px,4.5vw,64px)]">
    <div className="flex items-center justify-between"><h1 className="page-title">All Projects</h1><Button onClick={() => setModal(true)}>Add Project <Plus className="inline" size={16} /></Button></div>
    <div className="mt-8 flex flex-wrap items-center gap-3"><label className="flex w-full max-w-xs items-center gap-2 rounded-full bg-white px-4 py-3"><Search size={16}/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search" className="w-full outline-none"/></label><select className="ml-auto rounded-full border bg-transparent px-4 py-3 text-sm"><option>All Projects</option><option>Active</option><option>Done</option></select><select className="rounded-full border bg-transparent px-4 py-3 text-sm"><option>Newest</option><option>Oldest</option></select></div>
    <div className="mt-8 overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse text-left"><thead><tr className="border-b"><th>Project Name</th><th>Start Date</th><th>Deadline</th><th>Status</th><th>Files</th><th>Teams</th><th>Priority</th></tr></thead><tbody>{state.projects.filter((p)=>p.name.toLowerCase().includes(search.toLowerCase())).map((p)=><tr key={p.id} onClick={()=>selectProject(p.id)} className="cursor-pointer border-b-[12px] border-[#f6f8fa] bg-white transition hover:bg-blue-50"><td className="p-4 font-medium">{p.name}</td><td>{p.start}</td><td>{p.deadline}</td><td className={p.status==="Done"?"text-green-600":"text-pink-500"}>{p.status}</td><td><FileText className="mr-2 inline text-orange-400" size={16}/>{p.files} Files</td><td><div className="flex">{avatars.map((a)=><img key={a} src={a} className="-ml-2 size-7 rounded-full border-2 border-white object-cover first:ml-0" alt=""/>)}</div></td><td className={p.priority==="High"?"text-red-500":"text-amber-500"}>{p.priority}</td></tr>)}</tbody></table>
    </div>
    {modal && <Modal title="Add project" onClose={()=>setModal(false)}><form onSubmit={submit} className="space-y-4"><Field label="Project name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required/><Field label="Deadline" type="date" value={form.deadline} onChange={(e)=>setForm({...form,deadline:e.target.value})}/><label className="block text-xs text-slate-500">Priority<select value={form.priority} onChange={(e)=>setForm({...form,priority:e.target.value as Priority})} className="mt-1 w-full rounded-xl border p-3"><option>High</option><option>Medium</option><option>Low</option></select></label><Button className="w-full" type="submit">Create project</Button></form></Modal>}
  </div>;
}

function ProjectDetail() {
  const { state, selectProject, setProjectTab } = useApp();
  const project = state.projects.find((p)=>p.id===state.selectedProject) ?? state.projects[0];
  const tabs: ProjectTab[] = ["overview","tasks","teams","files"];
  return <div className="p-[clamp(18px,4.5vw,64px)] pt-8">
    <button onClick={()=>selectProject(null)} className="text-sm text-slate-500 hover:text-blue-600">Projects　›　<span className="text-black">{project.name}</span></button>
    <div className="mt-3 flex flex-wrap items-center gap-4"><h1 className="page-title">{project.name}</h1><Badge tone="green">{project.progress}% Completed</Badge><Card className="ml-auto min-w-72 !p-3"><p className="text-xs">Due Date</p><div className="my-2 h-1 rounded bg-blue-100"><div className="h-full w-3/5 rounded bg-blue-600"/></div><div className="flex justify-between text-[10px]"><span>Start Date:　Oct 12</span><span>Deadline:　Dec 25</span></div></Card></div>
    <nav className="mt-5 flex gap-4 sm:gap-10">{tabs.map((tab)=><button key={tab} onClick={()=>setProjectTab(tab)} className={`border-b-2 px-4 py-3 capitalize ${state.projectTab===tab?"border-blue-600 text-blue-600":"border-transparent text-slate-500"}`}>{tab}</button>)}</nav>
    <div className="mt-7 animate-page">{state.projectTab==="overview"&&<Overview/>}{state.projectTab==="tasks"&&<TaskBoard compact/>}{state.projectTab==="teams"&&<Teams/>}{state.projectTab==="files"&&<Files/>}</div>
  </div>;
}

function Overview() {
  return <div className="grid gap-6 lg:grid-cols-3"><div className="space-y-6 lg:col-span-2"><Card><h2 className="section-title">Description</h2><p className="mt-2 text-slate-600">This project focuses on organizing tasks, tracking progress, and coordinating team efforts to ensure timely delivery and clear visibility across all project activities.</p></Card><Card><h2 className="section-title">Project overview</h2><svg viewBox="0 0 600 180" className="mt-5 w-full"><path d="M0 125 C90 70 140 80 205 135 S290 145 330 45 S390 145 430 90 S520 165 600 50" fill="none" stroke="#3478ff" strokeWidth="3"/></svg></Card><Card><h2 className="section-title">Product Details</h2><div className="mt-5 grid gap-5 sm:grid-cols-3">{[["Project Type","SaaS"],["Start Date","Oct 12"],["Deadline","Dec 25"],["Priority","High"],["Total Tasks","140"]].map(([a,b])=><div key={a}><small className="text-slate-500">{a}</small><strong className="block">{b}</strong></div>)}</div></Card></div><div className="space-y-6"><Card><h2 className="section-title">Project Progress</h2><div className="mx-auto my-6 grid size-40 place-items-center rounded-full border-[14px] border-b-slate-100 border-r-slate-100 border-blue-600 text-2xl font-semibold">78%</div><div className="flex justify-between text-xs"><span>62/94<br/>Pending</span><span>36/94<br/>In progress</span><span>42/94<br/>Completed</span></div></Card><Card><h2 className="section-title">Team Members</h2>{["Mohanad wahib","Sara Hassan","Ali Mohamed","Khalid Mousa"].map((n,i)=><div key={n} className="flex items-center gap-3 py-3 text-sm"><img src={avatars[i]} className="size-9 rounded-full object-cover" alt=""/>{n}<small className="ml-auto">{i===0?"Leader":""}</small></div>)}</Card></div></div>;
}

function Teams() {
  const groups = ["UI/UX","Frontend","Backend","Marketing"];
  return <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">{groups.map((group,g)=><Card key={group} className="!p-0 overflow-hidden"><header className={`flex justify-between p-5 ${["bg-pink-50","bg-purple-50","bg-cyan-50","bg-slate-100"][g]}`}><h2 className="text-xl">{group}</h2><span className="text-xs">42% Completed</span></header><div className="p-4">{["Mohanad wahib","Sara Hassan","Ali Mohamed","Khalid Mousa","Ahmed Mohamed"].map((name,i)=><div key={name} className="flex items-center gap-2 border-b py-3 text-xs"><img src={avatars[i%4]} className="size-9 rounded-full object-cover" alt=""/><span className="flex-1">{name}<small className="block text-slate-500">{group} {i===0?"Lead":"Designer"}</small><span className="mt-2 block h-1 bg-blue-600"/></span>{12+i}/20</div>)}</div></Card>)}</div>;
}

function Files() {
  const { notify } = useApp();
  const files = Array.from({length:9},(_,i)=>`Design mockups${i?" "+(i+1):""}`);
  return <div><div className="flex items-center justify-between"><h2 className="page-title !text-2xl">Recent Files</h2><Button onClick={()=>notify("Upload complete")}>Upload File <Plus className="inline" size={16}/></Button></div><div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{files.map((file)=><Card key={file} className="flex items-center gap-4 border border-slate-300 !p-4"><FileText className="text-red-500" size={32}/><span className="flex-1"><strong>{file}</strong><small className="block">By Ahmed Hassan<br/>6.4 MB • 1h ago</small></span><button onClick={()=>notify(`${file} downloaded`)} aria-label={`Download ${file}`}><Download/></button></Card>)}</div></div>;
}
