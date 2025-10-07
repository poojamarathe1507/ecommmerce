import { useEffect,useState } from "react";
function App(){

   const [products,setproducts]=useState([]);
  //  const[cnt,setCnt]=useState(0);
  //  useEffect(()=>{
  //    fetch('http://localhost:3000/products')
  //       .then(res=>res.json())
  //       .then(res1=>setproducts(res1));
  //  },[cnt])
    // const data= ()=>{
    //     fetch('http://localhost:3000/products')
    //     .then(res=>res.json())
    //     .then(res1=>setproducts(res1));
    // }
    // data();

    console.log(products);
    console.log("render");

    return(
        <>
        <button onClick={()=>{
          setCnt(cnt+1)
        }}>Cnt</button>
        </>

    )

    
}
export default App;