import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home"; 
import Companies from "./pages/Companies";
import Profile from "./pages/Profile";
import Applies from "./pages/Applies";
import WantAJob from "./pages/WantAJob";
import ApplyPage from "./pages/ApplyPage";
import Login from "./pages/Login";      // New
import Register from "./pages/Register"; // New
import ProtectedRoute from "./components/ProtectedRoute"; // New
import PostAJob from "./pages/PostAJob";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/wantajob" element={<WantAJob />} />
        <Route path="/companies" element={<Companies />} />
        
        {/* Protected Routes - Only accessible if logged in */}
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/applies" element={<ProtectedRoute><Applies /></ProtectedRoute>} /> 
        <Route path="/postajob" element={<ProtectedRoute><PostAJob /></ProtectedRoute>} />
        <Route path="/apply" element={<ProtectedRoute><ApplyPage /></ProtectedRoute>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;