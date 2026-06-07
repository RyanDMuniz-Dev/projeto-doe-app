import { Navigate } from 'react-router';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const logged = localStorage.getItem('logged');

  if (logged !== 'true') {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}