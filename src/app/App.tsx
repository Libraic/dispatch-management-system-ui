import { ToastProvider } from "#/shared/ui/Toast/ToastProvider";
import { AppRoutes } from "#/app/AppRoutes";

export const App = () => {
  return (
    <ToastProvider>
      <AppRoutes />
    </ToastProvider>
  );
};
