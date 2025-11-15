import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Component/Home";
import Create from "./Component/Create";
import Update from "./Component/Update";
import Read from "./Component/Read";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/update/:id" element={<Update />} />
          <Route path="/read/:id" element={<Read />} />
          {/* ❌ Removed Delete route, since delete is handled inside Home */}
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
