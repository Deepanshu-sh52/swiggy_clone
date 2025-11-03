import React from "react";
import ReactDOM from "react-dom/client"
import Restaurants from "./components/Restaurants";
import { BrowserRouter,Route,Routes } from "react-router";
import Home from "./components/Home";
import Restaurantmenu from "./components/Restaurantmenu";
import SearchFood from "./components/Searchfood";
import SecondaryHome from "./components/SecondaryHome";
import { store } from "../stored/Stores";
import { Provider } from "react-redux";
import Checkout from "./components/Checkout";

function App()
{
    return(
        <Provider store={store}>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route element={<SecondaryHome></SecondaryHome>}>
            <Route path="/restaurant" element={<Restaurants></Restaurants>}></Route>
            <Route path="/city/delhi/:id" element={<Restaurantmenu></Restaurantmenu>}></Route>
            <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
            </Route>
            <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
        </Routes>
        </BrowserRouter>
        </Provider>
    )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>)