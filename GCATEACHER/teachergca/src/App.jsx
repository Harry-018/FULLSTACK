import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login.jsx";
import Classes from "./Pages/Classes.jsx";
import Uploads from "./Pages/Uploads.jsx";

function App() {

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="Classes" element={<Classes />}></Route>
          <Route path="Uploads" element={<Uploads />}></Route>
        </Routes>

      </div>
    </>
  )
}

export default App
