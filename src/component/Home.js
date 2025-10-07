import { useContext } from "react";
import App1 from "../App1";
import { ThemeContext } from "../Context/ThemeContext";
function Home(){

    const {theme} = useContext(ThemeContext);
    console.log(theme);
    return(
        <>
        <p>this is home page</p>
        <App1/>
        </>
    )
}
export default Home;