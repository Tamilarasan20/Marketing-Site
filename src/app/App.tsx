import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./routes";
import { Analytics } from "@vercel/analytics/react";
import { language } from "../i18n/site/text";

const router = createBrowserRouter(routes, { basename: language.prefix || "/" });

export default function App() {
  useEffect(() => {
    document.getElementById("s")?.remove();
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      <Analytics />
    </>
  );
}