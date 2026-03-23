import { BrowserRouter ,Route,Routes} from "react-router-dom"
import Nav from "./Nav"
import Home from "./Home"
import Register from "./Register"
import Login from "./Login"
import Footer from "./Footer"
import About from "./About"
import "./App.css"
const App=()=>{
return(
  <BrowserRouter>
  <Nav/>
  <Routes>
  <Route path="/" element={<Home/>}/> 
  <Route path="/reg" element={<Register/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/about" element={<About/>}/>
</Routes>
<Footer/>
  </BrowserRouter>  
)
}
export default App