import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import { IFormLoginValues } from "../interfaces/IFormLoginValues";

export default function LoginPage() {
  const { register, handleSubmit } = useForm<IFormLoginValues>({
    mode: "onChange",
  });
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: IFormLoginValues) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      toast.success("Login exitoso");
      navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      toast.error("Credenciales inválidas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 fade-in">
      <div className="card shadow p-4 w-100" style={{ maxWidth: "600px" }}>
        <h3 className="mb-3">Iniciar sesión</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              defaultValue={"john@mail.com"}
              {...register("email", { required: true })}
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              defaultValue={"changeme"}
              {...register("password", { required: true })}
              disabled={loading}
            />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Procesando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
