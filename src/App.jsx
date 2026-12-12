// import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import Cart from "./components/Cart";
// import Navbar from "./components/Navbar";
// import Product from "./components/Product";
// import { CartProvider } from "./context/CartContext";

// const Layout = ()=>{
//   return(
//     <>
//     <Navbar/>
//     <Outlet/>
//     </>
//   )
// }
// const router = createBrowserRouter([
//   {path: "/",element:<Layout/>,children:[
//     {index:true,element: <Product/>},
//     {path:"cart",element: <Cart/>}

//   ]}

// ])
      



// const App = () => {
//   return (
//     <CartProvider>
//       <RouterProvider router={router}/>
//       {/* <Navbar />
//       <Product />
//       <Cart /> */}

//     </CartProvider>
//   );
// };

// export default App;




import React, { lazy, Suspense, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";

import Navbar from "./components/Navbar";

const Product = lazy(() => import("./components/Product"));
const Cart = lazy(() => import("./components/Cart"));

const Layout = () => {

  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <Suspense fallback={<h2>Loading page...</h2>}>
        <Outlet context={{ search, setSearch }} />
      </Suspense>
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Product />
      },
      {
        path: "cart",
        element: <Cart />
      }
    ]
  }
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
