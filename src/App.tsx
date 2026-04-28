import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/layouts/Layout";
import HomePage from "@/pages/home/Page";
import ResortPage from "@/pages/resort/Page";

const App = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resort/:slug" element={<ResortPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
