import "bootstrap/dist/css/bootstrap.min.css";
import "@popperjs/core/dist/cjs/popper.js";
import "bootstrap/dist/js/bootstrap.min.js";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Menu from "./Menu";
import Home from "./Home";
import Cursos from "./Cursos";
import CadastroCurso from "./CadastroCurso";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Menu />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/cursos",
        element: <Cursos />
      },
      {
        path: "/cadastro",
        element: <CadastroCurso />
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;