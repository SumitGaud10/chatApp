import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Protected from "#components/Protected";

import RegisterPage from "./pages/RegisterPage";
import LandingPage from "./pages/LandingPage";
import AuthPage from "#components/AuthPage";
import ChatWrapper from "#components/ChatWrapper";
import GreetingPage from "./pages/GreetingPage";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        path: "",
        element: <LandingPage />,
      },
      {
        element: <AuthPage />,
        path: "auth",
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
          {
            path: "register",
            element: <RegisterPage />,
          },
        ],
      },

      {
        element: <Protected />,
        children: [
          {
            path: "/chat",
            element: <ChatWrapper />,
            children: [
              {
                index: true,
                element: <GreetingPage />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
