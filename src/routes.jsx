import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import App from "@/App.jsx";
import IndexPage from "@/components/IndexPage/IndexPage.jsx";
import RecipePage from "@/components/RecipePage/RecipePage.jsx";
import SearchPage from "@/components/SearchPage/SearchPage.jsx";
import AboutPage from "@/components/AboutPage/AboutPage.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<IndexPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="/meal/:id" element={<RecipePage />} />
      <Route path="/search/:searchText" element={<SearchPage />} />
    </Route>,
  ),
);

export default router;
