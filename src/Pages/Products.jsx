import { Link, Outlet } from "react-router-dom";

function Products() {
  return (
    <div className="products">

      <h2>Productos de la tienda</h2>
      <h2>Estos son todos los productos disponibles</h2>
      <br />

      <Link to="male">Male</Link>

      <br /><br />

      <Link to="female">Female</Link>

      <Outlet />

    </div>
  );
}

export default Products;