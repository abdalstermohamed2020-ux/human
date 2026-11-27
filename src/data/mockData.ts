import type { Message, Project, Task } from "../types";

export const avatars = ["/assets/87b9b.png", "/assets/68e5a.png", "/assets/59b37.png", "/assets/505e4.png"];

export const initialProjects: Project[] = [
  { id: 1, name: "Alpha", start: "2025-12-12", deadline: "2025-12-14", status: "active", files: 22, priority: "High", progress: 42 },
  { id: 2, name: "SepetGo", start: "2025-12-12", deadline: "2025-12-14", status: "Done", files: 22, priority: "Medium", progress: 74 },
];

export const initialTasks: Task[] = [
  { id: 1, title: "Create Wireframes", description: "Initial layout and structure for main page", status: "To-do", priority: "High", progress: 82, due: "Dec 12" },
  { id: 2, title: "User Research Analysis", description: "Initial layout and structure for main page", status: "To-do", priority: "Medium", progress: 52, due: "Dec 18" },
  { id: 3, title: "Design System Updates", description: "Update component library with new brand color", status: "To-do", priority: "Low", progress: 42, due: "Dec 20" },
  { id: 4, title: "Chat Screen Prototyping", description: "Create Interactive Prototype for Chat screen", status: "In Progress", priority: "High", progress: 62, due: "Dec 12" },
  { id: 5, title: "Create Miro interaction", description: "Initial layout and structure for main page", status: "In Progress", priority: "Low", progress: 32, due: "Dec 12" },
  { id: 6, title: "Mobile Responsiveness", description: "Create Interactive Prototype for Chat screen", status: "In Review", priority: "High", progress: 88, due: "Dec 12" },
  { id: 7, title: "Accessibility Audit", description: "Initial layout and structure for main page", status: "In Review", priority: "Low", progress: 90, due: "Dec 12" },
  { id: 8, title: "Login Screen", description: "Create Interactive Prototype for Chat screen", status: "Completed Tasks", priority: "High", progress: 100, due: "Dec 12" },
  { id: 9, title: "Survey", description: "Initial layout and structure for main page", status: "Completed Tasks", priority: "Low", progress: 100, due: "Dec 12" },
];

export const initialMessages: Message[] = [
  { id: 1, sender: "Mohamed Ahmed", body: "Hi team, the new dashboard direction looks great.", time: "5:18 pm" },
  { id: 2, sender: "You", body: "Thanks! I’ll finish the responsive states today.", time: "5:20 pm", mine: true },
  { id: 3, sender: "Mohamed Ahmed", body: "Perfect. We need to improve performance as the final step.", time: "5:22 pm" },
];
