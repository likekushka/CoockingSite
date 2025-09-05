import "./global.css";
import IndexPage from "@/components/IndexPage/IndexPage.jsx";
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  ScrollRestoration,
} from "react-router-dom";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";

function App() {
  return (
    <>
      <ScrollRestoration />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
