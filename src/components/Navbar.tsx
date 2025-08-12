import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark d-flex justify-content-between align-items-center g-3 px-5">
      <div className="">
        <Link className="navbar-brand" to="/">
          Store
        </Link>
      </div>

      <div className="">
        <button className="btn btn-outline-secondary" onClick={handleLogout}>
          <i className="fa-solid fa-arrow-right-from-bracket"></i> Cerrar sesión
        </button>
      </div>
    </nav>
  );
}
