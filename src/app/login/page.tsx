import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-muted sm:px-6">Cargando acceso…</div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
