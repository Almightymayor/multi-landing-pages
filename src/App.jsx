import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Business from "./pages/BusinessLanding";
import SaaS from "./pages/SaaSLanding";
import NFT from "./pages/NFTMint";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/business" element={<Business />} />
      <Route path="/saas" element={<SaaS />} />
      <Route path="/nft" element={<NFT />} />
    </Routes>
  );
}
