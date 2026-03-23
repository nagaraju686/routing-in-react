import axios from "axios"
import{useState,useEffect} from "react"
 const Home=()=>{
let[data,setData]=useState([])
useEffect(()=>{
  axios.get(`https://fakestoreapi.com/products`).then((res)=>{
setData(res.data)
  })
  .catch((error)=>{
    console.log(error)

  })

},[])
return(<div>
  
{data.map((obj,index)=>{
   return(
  <div key={index}>
  <img src={obj.image}/>
  <h1>{obj.title}</h1>
  <p>{obj.category}</p>
  <p>{obj.description}</p>
  <h1>${obj.price}</h1>
  </div>
   )
}
)}
</div>)

 }
 export default Home