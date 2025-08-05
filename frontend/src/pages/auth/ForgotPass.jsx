import AuthHeader from "../../components/auth/AuthHeader";
import ForgotPassFlow from "../../components/auth/ForgotPassFlow";

function ForgotPassPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center bg-orange-50 dark:bg-gray-900 pt-[125px]"
      role="main"
    >
      {/* Contenedor del formulario */}
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded shadow px-6 pt-6 pb-6 space-y-10">
        <AuthHeader />       {/* Encabezado de autenticación */}
        <ForgotPassFlow />   {/* Flujo de recuperación de contraseña */}
      </div>
    </main>
  );
}

export default ForgotPassPage;