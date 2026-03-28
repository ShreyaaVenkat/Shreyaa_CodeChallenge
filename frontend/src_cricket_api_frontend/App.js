import { BrowserRouter, Routes, Route } from "react-router-dom";
import PlayerList from "./components/PlayerList";
import AddPlayer from "./components/AddPlayer";
import UpdatePlayer from "./components/UpdatePlayer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PlayerList />} />
        <Route path="/add" element={<AddPlayer />} />
        <Route path="/update/:id" element={<UpdatePlayer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;