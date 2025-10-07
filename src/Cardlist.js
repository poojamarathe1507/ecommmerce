import Card from "./Card";
function Cardlist(props){
     const products = props.products1;
     console.log(products);
    return(
        <>
        {
            products && products.map((p,ind)=>{//&& is shortcircuit and
                return(<Card {...p} key={ind}/>)//ind means index
            })
        }
         
        </>
    )
}
export default Cardlist;