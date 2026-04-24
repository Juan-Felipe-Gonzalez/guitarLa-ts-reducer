import { CartActions } from "../reducers/cart-reducer";
import type { CartItem } from "../types/types"; 
import { useMemo, Dispatch } from "react";

type HeaderProps = {
  cart: CartItem[]
  dispatch: Dispatch<CartActions>
}

export default function Header({ cart , dispatch } : HeaderProps) {

  // Derived state
  // const cartIsEmpty = () => cart.length === 0 // return true or false
  // const cartTotal = () => cart.reduce((total, item) => total + (item.quantity * item.price), 0)

  const cartIsEmpty = useMemo( () => cart.length === 0, [cart] )
  const cartTotal = useMemo( () => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart])

  return (
    <header className="py-5 header">
      <div className="container-xl">
        <div className="row justify-content-center justify-content-md-between">
          <div className="col-8 col-md-3">
            <a href="index.html">
              <img
                className="img-fluid"
                src="/img/logo.svg"
                alt="imagen logo"
              />
            </a>
          </div>
          <nav className="col-md-6 a mt-5 d-flex align-items-start justify-content-end">
            <div className="carrito">
              <img
                className="img-fluid"
                src="/img/carrito.png"
                alt="imagen carrito"
              />

              <div id="carrito" className="bg-white p-3">
                {cartIsEmpty ? (
                  <p className="text-center">El carrito esta vacio</p>
                ) : (
                  <>
                    <table className="w-100 table">
                      <thead>
                        <tr key={'thead'}>
                          <th>Imagen</th>
                          <th>Nombre</th>
                          <th>Precio</th>
                          <th>Cantidad</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map((piano) => (
                          <tr key={piano.id}>
                            <td>
                              <img
                                className="img-fluid"
                                src={`/img/${piano.image}.jpg`}
                                alt="imagen guitarra"
                              />
                            </td>
                            <td>{piano.name}</td>
                            <td className="fw-bold">${piano.price}</td>
                            <td className="flex align-items-start gap-4">
                              <button onClick={() => dispatch({type:'decrease-quantity', payload: {id: piano.id}})} type="button" className="btn btn-dark">
                                -
                              </button>

                              ${piano.quantity}

                              <button onClick={() => dispatch({type:'increase-quantity', payload: {id: piano.id}})} type="button" className="btn btn-dark" >
                                +
                              </button>
                            </td>
                            <td>
                              <button onClick={() => dispatch({type:'remove-from-cart', payload: {id: piano.id}})} className="btn btn-danger" type="button" >
                                X
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <p className="text-end">
                      Total pagar: <span className="fw-bold">${cartTotal}</span>
                    </p>
                  </>
                )}
                
                <button onClick={() => dispatch({type:'clear-cart'})} className="btn btn-dark w-100 mt-3 p-2">
                  Clear cart
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
