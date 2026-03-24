import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Study from "./pages/Study";
import Doubt from "./pages/Doubt";
import MockTest from "./pages/MockTest";
import Planner from "./pages/Planner";
import ChatPage from "./pages/ChatPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Study />} />
          <Route path="/doubt" element={<Doubt />} />
          <Route path="/mock" element={<MockTest />} />
          <Route path="/planner" element={<Planner />} />       
          <Route path="/chat" element={<ChatPage />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;