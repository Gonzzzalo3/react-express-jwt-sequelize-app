import AuthHeader from "../../components/auth/AuthHeader.jsx";
import LoginForm from "../../components/forms/LoginForm.jsx"
import { loginUser } from "../../services/LoginService.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function LoginPage() {

  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = async (formData) => {
    try {
      const res = await loginUser(formData); 
    
      localStorage.setItem("token", res.data.token);

      navigate("/");

    } catch (error) {
      setError("Credenciales inválidas");
      console.error("Login error:", error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-orange-50 dark:bg-gray-900 pt-[40px]" role="main">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded shadow px-6 pt-6 pb-6 space-y-10">
        <AuthHeader />
        <LoginForm onSubmit={handleLogin}/>
      </div>
    </main>
  );
}

export default LoginPage;
