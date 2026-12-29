import { authClient } from "../lib/auth-client";
import { Navigate, Outlet } from "react-router-dom";

function AuthPage() {
  const session = authClient.useSession();

  if (session.data?.user) {
    return <Navigate to={"/chat"} />;
  }
  return <Outlet />;
}

export default AuthPage;
