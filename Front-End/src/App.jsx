import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from './Pages/Home.jsx';
import AdminDashboard from "./Pages/AdminDashboard.jsx";
import NotFound from "./Pages/NotFound.jsx";
import UserDashboard from "./Pages/UserDashboard.jsx";
const App = () => {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/my-reservations" element={<UserDashboard />} />
        </Routes>
        <Toaster />
      </Router>
    </>
  );
};

export default App;