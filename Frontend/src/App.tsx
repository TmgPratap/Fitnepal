
import { Navigate, Route, Routes } from "react-router-dom";

import UIComponentShowcase from "./pages/UIComponentShowcase";

import AdminRoutes from "./Routes/AdminRoutes";
import MemberRoutes from "./Routes/MemberRoutes";

function App() {
  return (
    <Routes>
      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      {/* UI Component Testing */}
      <Route
        path="/ui-showcase"
        element={<UIComponentShowcase />}
      />

      {/* Admin Portal */}
      <Route
        path="/admin/*"
        element={<AdminRoutes />}
      />

      {/* Member Portal */}
      <Route
        path="/member/*"
        element={<MemberRoutes />}
      />
    </Routes>
  );
}

export default App;
