import { authClient } from "../lib/auth-client";
import { Navigate, Outlet } from "react-router-dom";

function Protected() {
  const session = authClient.useSession();

  if (!session.data?.user) {
    return <Navigate to={"/auth/login"} />;
  }
  return <Outlet />;
}

export default Protected;
