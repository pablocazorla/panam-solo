import { createRoot } from "react-dom/client";
import useAppContext, { AppProvider } from "@/context";
import "@/assets/index.css";
import EventsView from "./views/events";
import HomeView from "./views/home";
import PanamView from "./views/panam";
import ResolutionView from "./views/resolution";
import EngineersView from "./views/enginners";

function App() {
  const { currentView } = useAppContext();

  let content = null;

  switch (currentView) {
    case "home":
      content = <HomeView />;
      break;
    case "events":
      content = <EventsView />;
      break;
    case "enginners":
      content = <EngineersView />;
      break;
    case "resolution":
      content = <ResolutionView />;
      break;
    case "panam":
      content = <PanamView />;
      break;
    default:
      content = <HomeView />;
      break;
  }

  return (
    <div className="max-w-xl mx-auto h-dvh bg-white flex flex-col justify-center overflow-y-auto">
      <div className="py-10 px-20 w-full">{content}</div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <AppProvider>
    <App />
  </AppProvider>,
);
