import {Routes,Route} from "react-router-dom";
import Home from "../Home/Home";
import About from "../About/About";
import Mobiles from "../Mobiles/Mobiles";
import Kitchen from "../Kitchen/Kitchen";
import Watches from "../Watches/Watches";
import Electronics from "../Electronics/Electronics";
import Cart from "../Cart/Cart";
import Login from "../Login/Login";

export default function Links(){
    return(
        <>
        
        <Routes>
                <Route path="/about" element={<About/>}></Route>
                <Route path="/home" element={<Home/>}></Route>
                <Route path="/Mobiles" element={<Mobiles/>}></Route>
                <Route path="/Kitchen" element={<Kitchen/>}></Route>
                
                <Route path="/Watches" element={<Watches/>}></Route>
                
                <Route path="/Cart" element={<Cart/>}></Route>
                
                <Route path="/Electronics" element={<Electronics/>}></Route>
                <Route path="/Login" element={<Login/>}></Route>

            
        </Routes>
        </>
    )
}
