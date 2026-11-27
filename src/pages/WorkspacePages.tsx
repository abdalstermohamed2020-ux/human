import { Bot, CalendarDays, Camera, CheckCircle2, Clock3, Download, Edit3, Send, TrendingUp, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button, Card, Field } from "../components/ui";
import { avatars } from "../data/mockData";
import { useApp } from "../context/AppContext";

export function WorkspacePages({kind}:{kind:"meetings"|"reports"|"profile"|"ai"}){
  if(kind==="meetings")return <Meetings/>;
  if(kind==="reports")return <Reports/>;
  if(kind==="profile")return <Profile/>;
  return <Ai/>;
}

function Meetings(){
  const {notify}=useApp();
  const meetings=[["Design Review","Today, 14:00 – 15:00","UI/UX Team"],["Sprint Planning Meeting","Dec 12, 13:00 – 13:30","Product Team"],["UX Feedback Session","Dec 18, 14:00 – 15:00","Design Team"],["Frontend Weekly","Dec 20, 10:00 – 11:00","Frontend Team"]];
  return <div className="p-[clamp(18px,4.5vw,64px)]"><div className="flex justify-between"><div><h1 className="page-title">Meetings</h1><p className="text-slate-500">Plan, join, and review your team sessions.</p></div><Button onClick={()=>notify("Meeting scheduled")}>Schedule Meeting</Button></div><div className="mt-8 grid gap-5 lg:grid-cols-2">{meetings.map(([name,time,team],i)=><Card key={name} className="border border-slate-100"><div className="flex"><span className="rounded-xl bg-blue-50 p-3 text-blue-600"><CalendarDays/></span><span className="ml-4"><strong className="text-lg">{name}</strong><small className="block text-slate-500">{team}</small></span><span className={`ml-auto size-2 rounded-full ${i?"bg-amber-400":"bg-green-500"}`}/></div><p className="mt-6 flex gap-2 text-sm"><Clock3 size={18}/>{time}</p><div className="mt-6 flex items-center"><div className="flex">{avatars.slice(0,4).map(a=><img key={a} src={a} className="-ml-2 size-8 rounded-full border-2 border-white object-cover first:ml-0" alt=""/>)}</div><Button onClick={()=>notify(`Joining ${name}`)} className="ml-auto">Join meeting</Button></div></Card>)}</div></div>;
}

function Reports(){
  const {state,notify}=useApp();
  return <div className="p-[clamp(18px,4.5vw,64px)]"><div className="flex items-center justify-between"><div><h1 className="page-title">Reports</h1><p className="text-slate-500">Workspace health and delivery performance.</p></div><Button onClick={()=>notify("Report exported")}><Download className="mr-2 inline" size={16}/>Export</Button></div><div className="mt-8 grid gap-5 sm:grid-cols-3">{[["Project velocity","+18%",TrendingUp],["Completed tasks",state.tasks.filter(t=>t.status==="Completed Tasks").length,CheckCircle2],["Team utilization","82%",Users]].map(([a,b,Icon])=><Card key={String(a)}><Icon className="text-blue-600"/><p className="mt-5 text-slate-500">{a as string}</p><strong className="text-4xl">{b as string|number}</strong></Card>)}</div><div className="mt-5 grid gap-5 lg:grid-cols-3"><Card className="lg:col-span-2"><h2 className="section-title">Team performance</h2><div className="mt-8 flex h-64 items-end justify-around gap-4 border-b">{[45,70,58,90,76,86].map((v,i)=><div key={i} className="flex h-full flex-1 items-end"><div className={`w-full rounded-t-xl ${i===3?"bg-blue-600":"bg-blue-200"} report-bar-${i}`}/></div>)}</div><div className="mt-3 flex justify-around text-xs text-slate-500"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></Card><Card><h2 className="section-title">Project status</h2><div className="mx-auto my-8 size-44 rounded-full border-[25px] border-blue-600 border-r-cyan-400 border-b-green-500"/>{state.projects.map(p=><div key={p.id} className="flex justify-between border-b py-4"><span>{p.name}</span><strong>{p.progress}%</strong></div>)}</Card></div></div>;
}

function Profile(){
  const {state,saveProfile,logout}=useApp();
  const [edit,setEdit]=useState(false);
  const [form,setForm]=useState(state.profile);
  const submit=(e:FormEvent)=>{e.preventDefault();saveProfile(form);setEdit(false);};
  return <div className="p-[clamp(18px,4.5vw,64px)]"><h1 className="page-title">Profile</h1><div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]"><Card className="text-center"><div className="relative mx-auto w-fit"><img src={avatars[0]} className="size-32 rounded-full object-cover" alt="Profile"/><button onClick={()=>setEdit(true)} className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-3 text-white" aria-label="Update profile photo"><Camera size={18}/></button></div><h2 className="mt-5 text-2xl font-semibold">{state.profile.name}</h2><p className="text-slate-500">{state.profile.role}</p><Button onClick={()=>setEdit(!edit)} className="mt-6"><Edit3 className="mr-2 inline" size={16}/>Edit profile</Button><button onClick={logout} className="mt-3 block w-full text-sm text-red-500">Sign out</button></Card><Card><h2 className="section-title">Personal information</h2><form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Full name" disabled={!edit} value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/><Field label="Role" disabled={!edit} value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})}/><Field label="Email" type="email" disabled={!edit} value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/><Field label="Phone" disabled={!edit} value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})}/>{edit&&<Button className="sm:col-span-2">Save changes</Button>}</form><h2 className="mt-10 section-title">Preferences</h2>{["Email notifications","Meeting reminders","Weekly project summary"].map((p)=><label key={p} className="flex items-center justify-between border-b py-4">{p}<input type="checkbox" defaultChecked className="size-5 accent-blue-600"/></label>)}</Card></div></div>;
}

function Ai(){
  const {state,sendAiMessage}=useApp();
  const [body,setBody]=useState("");
  const submit=(e:FormEvent)=>{e.preventDefault();if(body.trim()){sendAiMessage(body);setBody("");}};
  return <div className="mx-auto flex min-h-[calc(100dvh-72px)] max-w-5xl flex-col p-[clamp(18px,4vw,48px)]"><div className="text-center"><span className="inline-block rounded-2xl bg-blue-100 p-4 text-blue-600"><Bot size={36}/></span><h1 className="mt-4 page-title">Ask AI</h1><p className="text-slate-500">Ask anything about your projects, tasks, and team.</p></div><div className="my-8 flex-1 space-y-4">{state.aiMessages.map(m=><div key={m.id} className={`max-w-[78%] rounded-2xl p-4 ${m.mine?"ml-auto bg-blue-600 text-white":"bg-white shadow-sm"}`}><strong className="mb-1 block text-xs">{m.sender}</strong>{m.body}</div>)}</div><div className="mb-4 flex flex-wrap justify-center gap-2">{["What’s blocking Alpha?","Summarize this week","Plan my next sprint"].map(q=><button key={q} onClick={()=>sendAiMessage(q)} className="rounded-full border bg-white px-4 py-2 text-sm hover:border-blue-500">{q}</button>)}</div><form onSubmit={submit} className="flex items-center rounded-2xl bg-white p-3 shadow-lg"><input value={body} onChange={(e)=>setBody(e.target.value)} className="flex-1 px-3 outline-none" placeholder="Ask me anything about your workspace..."/><button aria-label="Send to AI" className="rounded-full bg-blue-600 p-3 text-white"><Send size={19}/></button></form></div>;
}
