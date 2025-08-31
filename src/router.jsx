import { createBrowserRouter } from "react-router-dom";
import { Home } from "./pages/Home";
import Products from "./pages/Products";
import ServicePoints from "./pages/ServicePoints";
import Dealers from "./pages/Dealers";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/products", element: <Products /> },
  { path: "/service-points", element: <ServicePoints /> },
  { path: "/dealers", element: <Dealers /> },
  { path: "/About-us", element: <AboutUs /> },
  { path: "/contact-us", element: <ContactUs /> },
]);
