import { BrowserRouter, Route, Routes } from "react-router-dom";
import Stats from "./stats.jsx";
import Login from "./login.jsx";

function App() {

  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Stats/>}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
