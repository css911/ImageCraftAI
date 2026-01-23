import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";
import BuyCredit from "./pages/BuyCredit.jsx";
import NavigationBar from "./components/NavigationBar.jsx";

const $COMPONENT$ = () => {
    return (
        <div className= 'px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen
        bg-gradient-to-b from-blue-100 to-orange-100'>
            <NavigationBar />
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/result' element={<Result/>}/>
              <Route path='/buy' element={<BuyCredit/>}/>

          </Routes>
        </div>
    );
};

export default $COMPONENT$;
