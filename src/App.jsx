import { useState } from 'react'
import Home from './pages/Home'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  replace,
} from "react-router-dom";
import Editor from './pages/EditorApresetancao/Editor';
import Apresentacao from './pages/Apresentacao';

function App() {

  return (
    <>
     <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/editor/:id" element={<Editor/>}/>
          <Route path="/informativo/:id" element={<Apresentacao/>}/>
          {/* <Dashboard/> */}
        </Routes>
      </Router>
    </>
  )
}

export default App
