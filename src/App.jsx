import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import ProjectTodoPage from "./pages/ProjectTodoPage";
import ProjectStorePage from "./pages/ProjectStorePage";
import ProjectBlogPage from "./pages/ProjectBlogPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects/ecommerce" element={<ProjectStorePage />} />
          <Route path="/projects/todo" element={<ProjectTodoPage />} />
          <Route path="/projects/blog" element={<ProjectBlogPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
