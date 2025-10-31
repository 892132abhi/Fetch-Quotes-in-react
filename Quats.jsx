
import {useState,useEffect} from 'react'
function Quats(){
const[Data,SetData] = useState([])
useEffect(()=>{
fetch("https://dummyjson.com/quotes")
.then(res=>res.json())
.then(result=>SetData(result.quotes.slice(0,10)))
})

return(<>
    
        <h1>{Data.map((item)=>(
            <li key={item.id}>{item.quote}</li>
        ))}</h1>

        </>)
}
export default Quats