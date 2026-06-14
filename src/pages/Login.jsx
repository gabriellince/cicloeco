import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    // Simulação de login
    if (email && password) {
      navigate("/upload"); // redireciona após login
    } else {
      alert("Preencha todos os campos");
    }
  }

  return (
    <div className="page">
      <div className="login-container">
        <h1>Bem vindo de volta!</h1>
        <p>Faça login para continuar aprendendo e identificando resíduos</p>

        <form onSubmit={handleLogin}>
          <label>Endereço de email</label>
          <input
            type="email"
            placeholder="nome@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Insira sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Lembre-me</label>
          </div>

          <button type="submit" onClick={() => navigate("/dashboard")}>Login</button>
        </form>

        <p className="signup-text">
          Ainda não tem uma conta? <Link to="/register">Registrar</Link>
        </p>

        <div className="footer-text">
          Privacy first: We never store your waste photos.
        </div>
      </div>
    </div>
  );
}