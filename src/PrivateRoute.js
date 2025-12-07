import { useAuth } from "./authContext";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const { user } = useAuth();

  if (user === undefined) return <p>Cargando...</p>;
  return user ? children : <Navigate to="/login" />;
}