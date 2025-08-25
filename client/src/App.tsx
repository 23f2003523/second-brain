import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Dashboard } from "./pages/dashboard";
import { Signup } from "./pages/signup";
import { Login } from "./pages/login";
import { YoutubeDashboard } from "./pages/youtube";
import { LinkedinDashboard } from "./pages/linkedin";
import { TweeterDashboard } from "./pages/tweeter";
import { ProtecttedRoute } from "./components/protectedroute";
import { ShareBrain } from "./pages/sharebrain";


function App() {

  return (
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<ProtecttedRoute><Dashboard/></ProtecttedRoute>}/>
      <Route path="/youtube" element={<ProtecttedRoute><YoutubeDashboard/></ProtecttedRoute>}/>
      <Route path="/linkedin" element={<ProtecttedRoute><LinkedinDashboard/></ProtecttedRoute>}/>
      <Route path="/tweeter" element={<ProtecttedRoute><TweeterDashboard/></ProtecttedRoute>}/>
      <Route path="/share/:sharelink" element={<ShareBrain/>} />
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
   </BrowserRouter>
  )
}

export default App
