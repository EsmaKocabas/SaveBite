
import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import Layout from "./components/layout/Layout";

import ProtectedRoute from "./components/auth/ProtectedRoute";

import PublicRoute from "./components/auth/PublicRoute";

import "./App.css";

// Sayfaları ihtiyaç duyulduğunda yükle

const Dashboard = lazy(() =>
  import("./pages/Dashboard")
);

const Pantry = lazy(() =>
  import("./pages/Pantry")
);

const ExpiryRadar = lazy(() =>
  import("./pages/ExpiryRadar")
);

const Recipes = lazy(() =>
  import("./pages/Recipes")
);

const ZeroWaste = lazy(() =>
  import("./pages/ZeroWaste")
);

const Login = lazy(() =>
  import("./pages/Login")
);

const Register = lazy(() =>
  import("./pages/Register")
);

const ForgotPassword = lazy(() =>
  import("./pages/ForgotPassword")
);

// Sayfa yüklenirken gösterilecek bileşen

function PageLoader() {

  return (

    <div
      className="page-loader"
      role="status"
      aria-live="polite"
    >

      <LoaderCircle
        size={36}
        className="page-loader-icon"
      />

      <span>Sayfa yükleniyor...</span>

    </div>

  );

}

function App() {

  return (

    <BrowserRouter>

      <Suspense fallback={<PageLoader />}>

        <Routes>

          {/* Herkese açık sayfalar */}

          <Route element={<PublicRoute />}>

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />

          </Route>

          {/* Oturum gerektiren sayfalar */}

          <Route element={<ProtectedRoute />}>

            <Route element={<Layout />}>

              <Route
                index
                element={<Dashboard />}
              />

              <Route
                path="/pantry"
                element={<Pantry />}
              />

              <Route
                path="/expiry-radar"
                element={<ExpiryRadar />}
              />

              <Route
                path="/recipes"
                element={<Recipes />}
              />

              <Route
                path="/zero-waste"
                element={<ZeroWaste />}
              />

            </Route>

          </Route>

          {/* Geçersiz adres kontrolü */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </Suspense>

    </BrowserRouter>

  );

}

export default App;
