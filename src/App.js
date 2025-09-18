import React from "react";
//import Profile from "./Profile";
//import { Technical } from "./Technical";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Final from "./Componets/Final";
import Main from "./Componets/Main";
import Inner from "./Componets/Inner";


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/main" element={<Main/>}/>
        <Route path="/inner" element={<Inner/>}   />
        <Route path="final" element={<Final/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
