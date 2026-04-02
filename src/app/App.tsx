import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "./components/ui/sonner";
import { UserProvider } from "./contexts/UserContext";

export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </UserProvider>
  );
}