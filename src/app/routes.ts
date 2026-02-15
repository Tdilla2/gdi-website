import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/app/components/root-layout";
import { HomePage } from "@/app/pages/home-page";
import { ServicesPage } from "@/app/pages/services-page";
import { AboutPage } from "@/app/pages/about-page";
import { ContactPage } from "@/app/pages/contact-page";
import { PrivacyPage } from "@/app/pages/privacy-page";
import { ClarifiProPage } from "@/app/pages/clarifipro-page";
import { KidTrackerPage } from "@/app/pages/kidtracker-page";
import { ProjectsPage } from "@/app/pages/projects-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "services", Component: ServicesPage },
      { path: "products/clarifipro", Component: ClarifiProPage },
      { path: "products/kidtracker", Component: KidTrackerPage },
      { path: "projects", Component: ProjectsPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "privacy", Component: PrivacyPage },
    ],
  },
]);
