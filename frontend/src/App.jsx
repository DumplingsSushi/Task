import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import Signup from "./Components/Signup";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/Dashboard" element={<Dashboard/>} />
        </Routes>
      </Router>
    </> 
  );
}
