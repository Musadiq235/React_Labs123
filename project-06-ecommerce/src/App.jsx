import { useState }                              from 'react';
import { BrowserRouter, Routes, Route }          from 'react-router-dom';
import Navbar                                    from './components/Navbar';
import Home                                      from './pages/Home';
import Products                                  from './pages/Products';
import Cart                                      from './pages/Cart';
import Checkout                                  from './pages/Checkout';


function App() {
  const [cart, setCart] = useState([]);


  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
     
      return [...prev, { ...product, qty: 1 }];
    });
  };

  
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };


  const updateQty = (id, newQty) => {
    if (newQty < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item => item.id === id ? { ...item, qty: newQty } : item)
    );
  };

  
  const clearCart = () => setCart([]);

  // Total items in cart for badge
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
   
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route path="/"          element={<Home     addToCart={addToCart} />} />
        <Route path="/products"  element={<Products addToCart={addToCart} cart={cart} />} />
        <Route path="/cart"      element={<Cart     cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />} />
        <Route path="/checkout"  element={<Checkout cart={cart} clearCart={clearCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;