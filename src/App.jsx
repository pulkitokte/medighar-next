import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "@/shared/components/ScrollToTop.jsx";
import AppRoutes from "@/routes/AppRoutes.jsx";
import AuthProvider from "@/context/AuthProvider.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
