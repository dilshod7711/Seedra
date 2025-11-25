import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Layout from "./layout/Layout";
import HomeCardDetail from "./pages/home/homeCard/homeCardDetail/HomeCardDetail";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/:id" element={<HomeCardDetail />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
