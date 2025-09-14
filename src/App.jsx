import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./pages/Main.jsx";
import Header from "./components/header";
import ArrowButtons from "./components/ArrowButtons";
import Mazda6gg from "./pages/mazda6gg.jsx";
import Mazda6gh from "./pages/mazda6gh.jsx";
import Mazda6gj from "./pages/mazda6gj.jsx";
import Login from "./pages/login.jsx";
import Footer from "./components/footer";


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/mazda6gg" element={<Mazda6gg />} />
        <Route path="/mazda6gh" element={<Mazda6gh />} />
        <Route path="/mazda6gj" element={<Mazda6gj />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />

      <ArrowButtons />
    </Router>
  );
}

export default App;
