import {BrowserRouter,Routes,Route} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateTask from "./components/CreateTask";

function App(){

 return(

  <BrowserRouter>

   <Routes>

    <Route path="/" element={<Login/>} />

    <Route path="/dashboard" element={<Dashboard/>} />

    <Route path="/create-task" element={<CreateTask />} />

   </Routes>

  </BrowserRouter>

 )

}

export default App