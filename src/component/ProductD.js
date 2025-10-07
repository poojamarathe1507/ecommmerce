import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../useApi";

function ProductD(){

    const navigate =useNavigate();
    const Params =useParams();
    console.log(Params.pid);

    const{products} = useApi(`http://localhost:3000/products/${Params.pid}`);
    console.log(products);
    return(
        <>
           <p>product detail</p>
           {/* <h2>{products.id}</h2>
           <h2>{products.name}</h2>
           <h2>{products.price}</h2>
           <h2>{products.category}</h2> */}
           <div className="card" style={{width:500}}>
  <img className="card-img-top" src={products.img} alt="Card image"/>
  <div className="card-body">
    <h4 className="card-title">{products.name}</h4>
    <p className="card-text">{products.price}</p>
    <a href="#" className="btn btn-primary">Add to cart</a>
    <button className="btn btn-primary"
    onClick={()=>
      setTimeout(()=>{
        navigate('/home')
      },2000)
    }
    
    >GoBack</button>
  </div>
</div>

        </>
    )
}
export default ProductD;