export type Page = "dashboard" | "projects" | "tasks" | "chats" | "meetings" | "reports" | "profile" | "ai";
export type ProjectTab = "overview" | "tasks" | "teams" | "files";
export type TaskStatus = "To-do" | "In Progress" | "In Review" | "Completed Tasks";
export type Priority = "High" | "Medium" | "Low";

export interface Project {
  id: number;
  name: string;
  start: string;
  deadline: string;
  status: "active" | "Done";
  files: number;
  priority: Priority;
  progress: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  progress: number;
  due: string;
}

export interface Message {
  id: number;
  sender: string;
  body: string;
  time: string;
  mine?: boolean;
}

export interface Toast {
  id: number;
  message: string;
}
