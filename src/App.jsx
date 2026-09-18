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

function App() {

  return (
    <>
     <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Editor" element={<Editor/>}/>
          {/* <Dashboard/> */}
        </Routes>
      </Router>
    </>
  )
}

export default App
