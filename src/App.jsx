import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Logout from "./pages/Logout";

function App() {

  const isLoggedIn =
    localStorage.getItem("login") === "true";

  return (
    <BrowserRouter>

      <Routes>

        {/* Login Page */}
        <Route
  path="/login"
  element={<Login />}
/>

        {/* Home */}
        <Route
          path="/"
          element={
            isLoggedIn
              ? <Home />
              : <Navigate to="/login" />
          }
        />

        {/* Events */}
        <Route
          path="/events"
          element={
            isLoggedIn
              ? <Events />
              : <Navigate to="/login" />
          }
        />

        {/* Logout */}
        <Route
          path="/logout"
          element={<Logout />}
        />

        {/* Invalid Route */}
        <Route
          path="*"
          element={<Navigate to="/login" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;