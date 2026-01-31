import { Route, Routes } from "react-router";

import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

/**
 * APP ROUTING
 * 
 * Route structure:
 * - /login → Public (anyone can access)
 * - / → Protected (requires authentication)
 * - /create → Protected
 * - /note/:id → Protected
 * 
 * The ProtectedRoute wrapper checks if user is logged in.
 * If not, it redirects to /login automatically.
 */
const App = () => {
  return (
    <div className="relative h-full w-full">
      <Routes>
        {/* Public Route - Login Page */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes - Require Authentication */}
        <Route path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />
        <Route path="/create" element={
          <ProtectedRoute>
            <CreatePage />
          </ProtectedRoute>
        } />
        <Route path="/note/:id" element={
          <ProtectedRoute>
            <NoteDetailPage />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
};
export default App;