import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/SharedComponets/Header/Header';

const Root = () => {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
    </div>
  );
};

export default Root;