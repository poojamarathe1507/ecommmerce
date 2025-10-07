import { Navigate, NavLink, Outlet } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import light from '../icons/light_mode_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';
import dark from '../icons/contrast_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';

function Nav(){

  const {theme,setTheme} = useContext(ThemeContext);
      console.log(theme);

      let myStyle = {};
      if(theme === 'light'){
        myStyle ={
          background:'#DB7093'
        }
      }
        else if(theme === 'dark'){
           myStyle ={
          background:'#9966CC'
        }

      }
    return(
        <>
        <header>
        
        <nav className="navbar navbar-expand-sm navbar-light " style={myStyle} 
        // onClick={()=>setTheme('dark')}
         >

  <div className="container-fluid">
   
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink clasName="nav-link" to={"/home"}>Home</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/about"}>About</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/about1"}>About1</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/contact"}>Contact</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/reg"}>Registration</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/login"}>Login</NavLink>
      </li>
     
     //theme changer
      {
        theme === 'light'
        ?(
          <img src ={light}
          onClick={()=>setTheme('dark')}
          alt="light"
          />
        ):
        (
          <img src ={dark}
          onClick={()=>setTheme('light')}
          alt="dark"
          />
        )
      }


    </ul>
  </div>

</nav>
</header>
<main>
    <Outlet/>
</main>
        </>
    )
}
export default Nav;