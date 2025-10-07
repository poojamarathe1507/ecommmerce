import React, { Children } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App';
import App1 from './App1';
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router';
// import Home from './component/Home';
import About from './component/About';
import Contact from './component/Contact';
import Login from './component/Login';
// import Reg from './component/Reg';
import Nav from './component/Nav';
import ProductD from './component/ProductD';
import Error from './component/Error';
import About1 from './component/About1';
import ThemeProvider, { ThemeContext } from './Context/ThemeContext';




const Home = React.lazy(()=>import('./component/Home'));//lazy loading
const Reg =React.lazy(()=>import('./component/Reg'));
const router = createBrowserRouter([
   {
    index:"/",
    element:<Nav/>,
    children:[   
     { index:true,element:<Home/>},
     { path:'/home',element:<Home/>},
     { path:'/about',element:<About/>},
     { path:'/about1',element:<About1/>},

      {path:'/contact',element:<Contact/> },
      {path:'/login',element:<Login/>},
      {path:'/Reg',element:<Reg/>},
      {path:"/product/:pid",element:<ProductD/>},
      {path:"*",element:<Home/>}//wildcard path
],
     
     
     errorElement:<Error/>
},
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <App/>
  // <App1/>
  <ThemeProvider> <RouterProvider router = {router}/></ThemeProvider>
);


reportWebVitals();
