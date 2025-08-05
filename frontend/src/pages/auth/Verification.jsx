import AuthHeader from "../../components/auth/AuthHeader.jsx";
import VerificationForm from "../../components/forms/verificationForm.jsx";

function VerificationPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center bg-orange-50 dark:bg-gray-900 pt-[125px]"
      role="main"
    >
      {/* Contenedor del formulario de verificación */}
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded shadow px-6 pt-6 pb-6 space-y-10">
        <AuthHeader />           {/* Encabezado de autenticación */}
        <VerificationForm />     {/* Formulario para ingresar código de verificación */}
      </div>
    </main>
  );
}

export default VerificationPage;