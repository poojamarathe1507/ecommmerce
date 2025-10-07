import { useSearchParams } from "react-router-dom";

function Reg(){
    const[data,setData]=useSearchParams();
    console.log(data.get("name"));
    console.log(data.get("age"));

    return(
        <>
        <p>this is registration page</p>
        <button onClick={()=>setData({name:"pooja",age:data.get('age')})}>change</button>
        </>
    )
}
export default Reg;