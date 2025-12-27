import { lazy } from "react";
import Layout from "../layouts/Layout";
const Home = lazy(() => import("../pages/home"));
const Service = lazy(() => import('../pages/service'));
const About = lazy(() => import("../pages/about"));
const Philosophy = lazy(() => import("../pages/philosophy"));
const Services = lazy(() => import("../pages/services"));
const ContactUs = lazy(() => import("../pages/contact-us"));
export default {
  path: "/",
  element: <Layout />,
  children: [
    {
      index: true,
      element: <Home />,
    },
    {
      path: "about-us",
      element: <About />,
    },
    {
      path: "services",
      element: <Services />,
    },
    {
      path: '/services/:id',
      element: <Service />
    },
    {
      path: "philosophy",
      element: <Philosophy />,
    },
    {
      path: "contact-us",
      element: <ContactUs />,
    },
  ],
};
