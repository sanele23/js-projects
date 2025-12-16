// import { useState } from 'react';
// // import Hero from './components/Hero';
// import Header from './components/header/Header';

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <Header />
//     </>
//   )
// }

// export default App
import React from 'react';
import DefaultLayout from './layouts/DefaultLayout';
import Dashboard from './pages/Dashboard';

export default function App(){
  return (
  <DefaultLayout>
    <Dashboard/>
  </DefaultLayout>
);}
