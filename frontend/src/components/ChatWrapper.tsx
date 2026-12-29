import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function ChatWrapper() {
  return (
    <div className="flex h-screen min-w-0">
      <NavBar />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default ChatWrapper;
