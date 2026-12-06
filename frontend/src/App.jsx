import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";
import AddAdminForm from "./components/admin/forms/AddAdminForm.jsx";
import AddStoreForm from "./components/admin/forms/AddStoreForm.jsx";
import AddUserForm from "./components/admin/forms/AddUserForm.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import HomePage from "./pages/HomePage";
import StoresPage from "./pages/StoresPage";
import StoreDetails from "./pages/StoreDetails";
import SignupPage from "./pages/SignupPage";
import UserPanel from "./pages/UserPanel";
import ShopPanel from "./pages/ShopPanel";

const adminOnly = (page) => <ProtectedRoute role="ADMIN">{page}</ProtectedRoute>;

function App() {
  return (
    <Routes>

      <Route path="/storePanel" element={
  <ProtectedRoute role="STORE_OWNER"><ShopPanel /></ProtectedRoute>
} />

 <Route path="/signup" element={<SignupPage />} />


      <Route path="/stores/:storeId" element={
  <ProtectedRoute role="USER"><StoreDetails /></ProtectedRoute>
} />



      <Route path="/stores" element={
  <ProtectedRoute role="USER"><StoresPage /></ProtectedRoute>
} />
<Route path="/stores/:storeId" element={
  <ProtectedRoute role="USER"><h1>Store details</h1></ProtectedRoute>
} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={adminOnly(<AdminPanel />)} />
      <Route path="/admin/add-user" element={adminOnly(<AddUserForm />)} />
      <Route path="/admin/add-store" element={adminOnly(<AddStoreForm />)} />
      <Route path="/admin/add-admin" element={adminOnly(<AddAdminForm />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
     <Route path="/userPanel" element={
  <ProtectedRoute role="USER"><UserPanel /></ProtectedRoute>
} />
<Route path="/storePanel" element={
  <ProtectedRoute role="STORE_OWNER"><h1>Store Panel</h1></ProtectedRoute>
} />
    </Routes>
  );
}

export default App;