import Domov from './pages/Domov';
import Vydaje from './pages/Vydaje';
import Navigace from './parts/Navigace';

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navigace />

        <Routes>
          <Route path="/" element={<Domov/>} />
          <Route path="/vydaje" element={<Vydaje/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
