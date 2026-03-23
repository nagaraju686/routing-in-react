import { Link } from "react-router-dom"

const Nav=()=>{
return(
    <nav>
        <Link to ="/">Home</Link> <br />
        <Link to ="/login">login</Link> <br />
        <Link to ="/reg">register</Link> <br />
         <Link to ="/about">about</Link> <br />
    </nav>
)
}
export default Nav