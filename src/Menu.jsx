import { NavLink, Outlet } from "react-router-dom";

function Menu() {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-3">
        <NavLink className="navbar-brand" to="/">
          LPBD
        </NavLink>

        <NavLink className="text-white me-3" to="/">
          Home
        </NavLink>

        <NavLink className="text-white me-3" to="/cursos">
          Cursos
        </NavLink>

        <NavLink className="text-white" to="/cadastro">
          Cadastro
        </NavLink>
      </nav>

      <div className="container mt-3">
        <Outlet />
      </div>
    </>
  );
}

export default Menu;