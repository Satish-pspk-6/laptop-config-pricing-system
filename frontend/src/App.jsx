import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import ConfigBuilder from "./features/configurator/ConfigBuilder";
import ConfigurationList from "./features/configurations/ConfigurationList";
import ConfigurationDetail from "./features/configurations/ConfigurationDetail";
import ComponentList from "./features/components/ComponentList";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<ConfigBuilder />} />
        <Route path="/configurations" element={<ConfigurationList />} />
        <Route path="/configurations/:id" element={<ConfigurationDetail />} />
      </Route>

      <Route element={<ProtectedRoute adminOnly />}>
        <Route path="/components" element={<ComponentList />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
