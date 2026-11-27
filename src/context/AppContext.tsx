import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { initialMessages, initialProjects, initialTasks } from "../data/mockData";
import type { Message, Page, Priority, Project, ProjectTab, Task, TaskStatus, Toast } from "../types";

interface AppState {
  authenticated: boolean;
  page: Page;
  projectTab: ProjectTab;
  selectedProject: number | null;
  projects: Project[];
  tasks: Task[];
  messages: Message[];
  aiMessages: Message[];
  profile: { name: string; role: string; email: string; phone: string };
}

interface AppContextValue {
  state: AppState;
  toasts: Toast[];
  setPage: (page: Page) => void;
  setProjectTab: (tab: ProjectTab) => void;
  selectProject: (id: number | null) => void;
  login: () => void;
  logout: () => void;
  addProject: (name: string, deadline: string, priority: Priority) => void;
  addTask: (title: string, status: TaskStatus, priority: Priority) => void;
  moveTask: (id: number, status: TaskStatus) => void;
  sendMessage: (body: string) => void;
  sendAiMessage: (body: string) => void;
  saveProfile: (profile: AppState["profile"]) => void;
  notify: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    authenticated: false,
    page: "dashboard",
    projectTab: "overview",
    selectedProject: null,
    projects: initialProjects,
    tasks: initialTasks,
    messages: initialMessages,
    aiMessages: [{ id: 1, sender: "Collab AI", body: "Hi Mohamed. How can I help your team today?", time: "Now" }],
    profile: { name: "Mohamed Salah", role: "UI/UX Designer", email: "mohamed@collabspace.co", phone: "+1 202 555 0186" },
  });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const notify = (message: string) => {
    const toast = { id: Date.now(), message };
    setToasts((items) => [...items, toast]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== toast.id)), 2600);
  };
  const setPage = (page: Page) => setState((s) => ({ ...s, page, selectedProject: page === "projects" ? s.selectedProject : null }));
  const value = useMemo<AppContextValue>(() => ({
    state,
    toasts,
    setPage,
    setProjectTab: (projectTab) => setState((s) => ({ ...s, projectTab })),
    selectProject: (selectedProject) => setState((s) => ({ ...s, selectedProject, projectTab: "overview", page: "projects" })),
    login: () => setState((s) => ({ ...s, authenticated: true })),
    logout: () => setState((s) => ({ ...s, authenticated: false })),
    addProject: (name, deadline, priority) => {
      setState((s) => ({ ...s, projects: [...s.projects, { id: Date.now(), name, start: new Date().toISOString().slice(0, 10), deadline, status: "active", files: 0, priority, progress: 0 }] }));
      notify("Project created successfully");
    },
    addTask: (title, status, priority) => {
      setState((s) => ({ ...s, tasks: [...s.tasks, { id: Date.now(), title, status, priority, progress: 0, due: "Dec 25", description: "New task ready for your team" }] }));
      notify("Task created successfully");
    },
    moveTask: (id, status) => {
      setState((s) => ({ ...s, tasks: s.tasks.map((task) => task.id === id ? { ...task, status, progress: status === "Completed Tasks" ? 100 : task.progress } : task) }));
      notify(`Task moved to ${status}`);
    },
    sendMessage: (body) => setState((s) => ({ ...s, messages: [...s.messages, { id: Date.now(), sender: "You", body, time: "Now", mine: true }] })),
    sendAiMessage: (body) => setState((s) => ({ ...s, aiMessages: [...s.aiMessages, { id: Date.now(), sender: "You", body, time: "Now", mine: true }, { id: Date.now() + 1, sender: "Collab AI", body: "I’ve reviewed your workspace. I recommend prioritizing Mobile Responsiveness and the Accessibility Audit before the next design review.", time: "Now" }] })),
    saveProfile: (profile) => { setState((s) => ({ ...s, profile })); notify("Profile updated"); },
    notify,
  }), [state, toasts]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
