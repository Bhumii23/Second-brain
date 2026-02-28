// import { Dashboard } from "./pages/dashboard"
import { Dashboard } from "./pages/dashboard";
import { SignIn } from "./pages/signin";
import { SignUp } from "./pages/signup"
import { BrowserRouter,Routes,Route, Navigate} from "react-router-dom";

function App(){

  return <BrowserRouter>
  <Routes>
    <Route path="/" element={<Navigate to="signup" replace/>}></Route>
    <Route path="signup" element={<SignUp/>}></Route>
    <Route path="signin" element={<SignIn/>}></Route>
    <Route path="dashboard" element={<Dashboard/>}></Route>
    
  </Routes>
  </BrowserRouter>
    
}

export default App