import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
  }`;

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-slate-800">LaptopConfig Pro</span>
      </div>
      <div className="flex items-center gap-2">
        <NavLink to="/" end className={linkClass}>
          Configurator
        </NavLink>
        <NavLink to="/configurations" className={linkClass}>
          Saved Quotations
        </NavLink>
        {user?.role === "admin" && (
          <NavLink to="/components" className={linkClass}>
            Components
          </NavLink>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-500">
          {user?.name} · {user?.role}
        </span>
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
