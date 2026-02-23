import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./Auth/presentation/components/LoginPage";
import RegisterPage from "./Auth/presentation/components/RegisterPage";
import DashboardPage from "./Dashboard/presentation/DashboardPage";
import DashboardLayout from "./Layout/DashboardLayout";


function App() {
  return (
    <Routes>
      

      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
    
      </Route>


      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default App;
