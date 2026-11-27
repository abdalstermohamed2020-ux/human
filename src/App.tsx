import { AppProvider, useApp } from "./context/AppContext";
import { AppShell } from "./components/layout/AppShell";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { TasksPage } from "./pages/TasksPage";
import { ChatsPage } from "./pages/ChatsPage";
import { WorkspacePages } from "./pages/WorkspacePages";

function Router() {
  const { state } = useApp();
  if (!state.authenticated) return <AuthPage />;

  const page = {
    dashboard: <DashboardPage />,
    projects: <ProjectsPage />,
    tasks: <TasksPage />,
    chats: <ChatsPage />,
    meetings: <WorkspacePages kind="meetings" />,
    reports: <WorkspacePages kind="reports" />,
    profile: <WorkspacePages kind="profile" />,
    ai: <WorkspacePages kind="ai" />,
  }[state.page];

  return <AppShell>{page}</AppShell>;
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
