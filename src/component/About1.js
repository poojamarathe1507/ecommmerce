import { useForm } from "react-hook-form";

function About1(){
    const{register,handleSubmit,formState:{errors}} = useForm();


    const onsubmitHandler =(data)=>{
        console.log(data);
    }
    return(
        <>
        <form onSubmit={handleSubmit(onsubmitHandler)}>
            <input type="text" {...register('fname',{required:"this field is mandatory!!!"})} />
            {errors.fname && <p>{errors.fname.message}</p>}
            <br/><br/>
            <input type="text" {...register('lname',{required:"this field is mandatory!!!",pattern:/^[A-Za-z]+$/i})}/>
            {errors.lname && <p>{errors.lname.message}</p>}
            
            <br/><br/>
            <input type="email" {...register('email')} /><br/><br/>
            <input type="password" {...register('password',{required:"this field is mandatory!!!",
            minLength:{
                    value:3,
                    message:"min length should be 3"
                },maxLength:{
                    value:8,
                    message:"max length should be 9"
                }
            })}/>
            {errors.password && <p>{errors.password.message}</p>}
            
            <br/><br/>
           <input type="number" {...register('age',{required:"this is mandatory",
           min:{
            value:18,
            message:"min age should be 18"
           },
           max:{
            value:64,
            message:"max age should be 64"
           }
           
           })}/>
           {errors.age && <p>{errors.age.message}</p>}
            
            <button>Submit</button>
            

        </form>
        </>
    )
}
export default About1;