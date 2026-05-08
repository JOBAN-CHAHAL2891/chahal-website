import { Routes, Route } from "react-router-dom";

import Layout from "../layout/Layout";

import HomePage from "../pages/HomePage";
import ServicePage from "../pages/ServicePage";
import ProjectPage from "../pages/ProjectPage";
import ProjectDetails from "../pages/ProjectDetails";
import ContactForm from "../pages/ContactForm";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<HomePage />} />

        <Route
          path="services"
          element={<ServicePage />}
        />

        <Route
          path="projects"
          element={<ProjectPage />}
        />

        <Route
          path="projects/:slug"
          element={<ProjectDetails />}
        />

        <Route
          path="contact"
          element={<ContactForm />}
        />

      </Route>

    </Routes>
  );
};

export default AppRoutes;