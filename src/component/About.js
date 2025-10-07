import { useState } from "react";


function About(){

    const[formData,setformData]= useState({
        fname:'',
        lname:'',
        email:'',
        password:'',
        address:'',
        city:'',
        sub:false
       
    });
    

    const[error,setError]=useState({});

    
    const onsubmitHandler =(event)=>{
        event.preventDefault();
        setError({});
        if(formData.fname === '' || formData.fname === null){
            // alert("fname is required field");
            setError({
                fname:'cant be blank'
            })
        }
        else if(formData.password.length < 3 || formData.password.length > 9){
            // alert("should be in range")
            setError({
                password:'should be in range'
            })
        }
        else{
           console.log(formData);
        }
        return;
    }

    const onchangeHandler =(event)=>{
        setformData({
            ...formData,
            [event.target.name] : event.target.type==='checkbox'?event.target.checked :event.target.value
        })
    }
    return(
        <>
       <form onSubmit={onsubmitHandler}>
        <input name="fname" onChange={onchangeHandler} value={formData.fname}/><br/><br/><p style={{color:'red'}}>{error.fname}</p>
        <input name="lname" onChange={onchangeHandler} value={formData.lname}/><br/><br/>
        <input name="email" onChange={onchangeHandler} value={formData.email}/><br/><br/>
        <input name="password" onChange={onchangeHandler} value={formData.password}/><br/><br/><p style={{color:'red'}}>{error.password}</p>
        <textarea name="address" onChange={onchangeHandler} value={formData.address}></textarea><br/><br/>
        <select name="city" onChange={onchangeHandler} value={formData.city}>
            <option value="mumbai">mumbai</option>
            <option value="pune">pune</option>
            <option value="agra">agra</option>
            <option value="delhi">delhi</option>
             <option value="nagpur">nagpur</option>
            <option value="kolhapur">kolhapur</option>

        </select><br/><br/>

      <input type="checkbox" name="sub" onChange={onchangeHandler} checked={formData.sub}/><br/><br/>
        <button>Submit</button>
        

       </form>
       <p>{JSON.stringify(formData)}</p>
        </>
    )
}
export default About;