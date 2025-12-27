import { BrowserRouter } from "react-router-dom";
import Router from "./routes";
import SidebarProvider from "./contexts/useSidebar";
function App() {
  return (
    <SidebarProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </SidebarProvider>
  );
}

export default App;
