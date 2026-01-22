import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";
import BuyCredit from "./pages/BuyCredit.jsx";

const $COMPONENT$ = () => {
    return (
        <div>
          <Routes>
              <Route/>
          <Home/>
          <Result/>
          <BuyCredit/>
          </Routes>
        </div>
    );
};

export default $COMPONENT$;
