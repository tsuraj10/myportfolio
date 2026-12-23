/* The project uses simple JavaScript props instead of runtime prop validation. */
/* eslint-disable react/prop-types */

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  { id: 0, name: "Argentina", price: "Rs. 2099", image: "p1.jpg" },
  { id: 1, name: "PSG", price: "Rs. 1599", image: "p2.jpg" },
  { id: 2, name: "Barcelona", price: "Rs. 1899", image: "p3.jpg" },
  { id: 3, name: "Brazil", price: "Rs. 1399", image: "p4.jpg" },
  { id: 4, name: "Manchester City", price: "Rs. 1499", image: "p5.jpg" },
  { id: 5, name: "Manchester United", price: "Rs. 1199", image: "p6.jpg" },
  { id: 6, name: "Germany", price: "Rs. 1500", image: "p7.jpg" },
  { id: 7, name: "Real Madrid", price: "Rs. 1099", image: "p8.jpg" },
].map((product) => ({
  ...product,
  image: `/project-apps/store/${product.image}`,
}));

const cartStorageKey = "suraj-jerseypasal-cart";

const getSavedCart = () => {
  try {
    const savedCart = window.localStorage.getItem(cartStorageKey);
    const cart = savedCart ? JSON.parse(savedCart) : [];

    if (!Array.isArray(cart)) return [];
    return cart.filter((id) => products.some((product) => product.id === id));
  } catch {
    return [];
  }
};

const getPrice = (price) => Number(price.replace(/[^0-9]/g, ""));

const getQuantity = (cart, productId) =>
  cart.filter((id) => id === productId).length;

const ProductCard = ({ product, onAdd }) => (
  <article className="store-product">
    <div className="store-product-image">
      <img src={product.image} alt={`${product.name} jersey`} />
    </div>
    <div className="store-product-info">
      <span>JerseyPasal</span>
      <h2>{product.name}</h2>
      <strong>{product.price}</strong>
      <button type="button" onClick={() => onAdd(product.id)}>
        Add to cart <ArrowRight size={15} aria-hidden="true" />
      </button>
    </div>
  </article>
);

const CartItem = ({ product, quantity, onAdd, onRemove, onRemoveAll }) => (
  <div className="store-cart-item">
    <img src={product.image} alt="" />
    <div>
      <strong>{product.name}</strong>
      <span>
        {product.price} &middot; {quantity} {quantity === 1 ? "item" : "items"}
      </span>
    </div>
    <div className="store-quantity">
      <button
        type="button"
        aria-label={`Remove one ${product.name}`}
        onClick={() => onRemove(product.id)}
      >
        <Minus size={12} />
      </button>
      <strong>{quantity}</strong>
      <button
        type="button"
        aria-label={`Add another ${product.name}`}
        onClick={() => onAdd(product.id)}
      >
        <Plus size={12} />
      </button>
    </div>
    <button
      className="store-remove-button"
      type="button"
      aria-label={`Remove all ${product.name} items`}
      onClick={() => onRemoveAll(product.id)}
    >
      <Trash2 size={14} />
    </button>
  </div>
);

const CartDialog = ({
  cartItems,
  cartLength,
  total,
  getQuantityFor,
  onAdd,
  onRemove,
  onRemoveAll,
  onCheckout,
  onClose,
}) => (
  <div
    className="store-cart-backdrop"
    role="presentation"
    onClick={onClose}
  >
    <aside
      className="store-cart"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="store-cart-heading">
        <div>
          <span>Your selection</span>
          <h2>Shopping cart</h2>
        </div>
        <button type="button" aria-label="Close shopping cart" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      {cartItems.length ? (
        <div className="store-cart-items">
          {cartItems.map((product) => (
            <CartItem
              key={product.id}
              product={product}
              quantity={getQuantityFor(product.id)}
              onAdd={onAdd}
              onRemove={onRemove}
              onRemoveAll={onRemoveAll}
            />
          ))}
        </div>
      ) : (
        <p className="store-cart-empty">Your cart is ready for its first jersey.</p>
      )}

      <div className="store-cart-total">
        <div className="store-cart-total-line">
          <span>
            Total &middot; {cartLength} {cartLength === 1 ? "item" : "items"}
          </span>
          <strong>Rs. {total}</strong>
        </div>
        <button
          className="store-checkout-button"
          type="button"
          disabled={!cartLength}
          onClick={onCheckout}
        >
          Continue to checkout <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </aside>
  </div>
);

const CheckoutDialog = ({
  cartItems,
  cartLength,
  total,
  getQuantityFor,
  onCancel,
  onConfirm,
}) => (
  <div
    className="store-checkout-backdrop"
    role="presentation"
    onClick={onCancel}
  >
    <article
      className="store-checkout-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Confirm purchase"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="store-checkout-heading">
        <div>
          <span>Final review</span>
          <h2>Confirm purchase</h2>
        </div>
        <button type="button" aria-label="Close checkout" onClick={onCancel}>
          <X size={18} />
        </button>
      </div>

      <p className="store-checkout-intro">
        Review your items before placing this order.
      </p>

      {cartItems.length ? (
        <div className="store-checkout-items">
          {cartItems.map((product) => (
            <div className="store-checkout-item" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <strong>{product.name}</strong>
                <span>
                  {product.price} &times; {getQuantityFor(product.id)}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="store-cart-empty">There are no items left in this checkout.</p>
      )}

      <div className="store-checkout-total">
        <span>Total</span>
        <strong>Rs. {total}</strong>
      </div>
      <div className="store-checkout-actions">
        <button className="store-checkout-cancel" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button
          className="store-checkout-confirm"
          type="button"
          disabled={!cartLength}
          onClick={onConfirm}
        >
          Confirm purchase <CheckCircle2 size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  </div>
);

const ConfirmationDialog = ({ purchase, onClose }) => (
  <div
    className="store-confirmation-backdrop"
    role="presentation"
    onClick={onClose}
  >
    <article
      className="store-confirmation"
      role="dialog"
      aria-modal="true"
      aria-label="Purchase confirmed"
      onClick={(event) => event.stopPropagation()}
    >
      <CheckCircle2 size={42} aria-hidden="true" />
      <p>Order #{purchase.orderNumber}</p>
      <h2>Purchase confirmed</h2>
      <span>
        Your order for {purchase.count} {purchase.count === 1 ? "item" : "items"} has been received.
      </span>
      <div className="store-confirmation-items">
        {purchase.items.map((product) => (
          <div className="store-confirmation-item" key={product.id}>
            <img src={product.image} alt="" />
            <div>
              <strong>{product.name}</strong>
              <span>Qty {product.quantity}</span>
            </div>
          </div>
        ))}
      </div>
      <strong className="store-confirmation-total">Rs. {purchase.total}</strong>
      <button className="project-app-button" type="button" onClick={onClose}>
        Continue shopping
      </button>
    </article>
  </div>
);

const ProjectStorePage = () => {
  const [cart, setCart] = useState(getSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [purchaseConfirmation, setPurchaseConfirmation] = useState(null);

  const cartItems = products.filter((product) => cart.includes(product.id));
  const getQuantityFor = (productId) => getQuantity(cart, productId);
  const total = cartItems.reduce(
    (sum, product) => sum + getPrice(product.price) * getQuantityFor(product.id),
    0,
  );

  useEffect(() => {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId) => {
    setCart((currentCart) => [...currentCart, productId]);
  };

  const removeOneFromCart = (productId) => {
    setCart((currentCart) => {
      const itemIndex = currentCart.indexOf(productId);
      if (itemIndex === -1) return currentCart;

      return [
        ...currentCart.slice(0, itemIndex),
        ...currentCart.slice(itemIndex + 1),
      ];
    });
  };

  const removeAllFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((id) => id !== productId),
    );
  };

  const beginCheckout = () => {
    if (!cart.length) return;

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const confirmPurchase = () => {
    if (!cart.length) return;

    setPurchaseConfirmation({
      total,
      count: cart.length,
      orderNumber: String(Date.now()).slice(-6),
      items: cartItems.map((product) => ({
        ...product,
        quantity: getQuantityFor(product.id),
      })),
    });
    setCart([]);
    setIsCheckoutOpen(false);
  };

  return (
    <main className="project-app-page store-app-page">
      <div className="project-app-inner">
        <Link to="/projects" className="project-back-link">
          <ArrowLeft size={15} aria-hidden="true" /> Back to projects
        </Link>

        <header className="store-header">
          <div>
            <p className="project-app-label">
              <ShoppingBag size={15} aria-hidden="true" /> A small project I built
            </p>
            <h1>JerseyPasal</h1>
            <p>A simple jersey shop with a product grid, cart, and checkout flow.</p>
          </div>
          <button
            className="store-cart-button"
            type="button"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart size={17} aria-hidden="true" /> Cart <span>{cart.length}</span>
          </button>
        </header>

        <section className="store-grid" aria-label="Football jerseys">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </section>
      </div>

      {isCartOpen && (
        <CartDialog
          cartItems={cartItems}
          cartLength={cart.length}
          total={total}
          getQuantityFor={getQuantityFor}
          onAdd={addToCart}
          onRemove={removeOneFromCart}
          onRemoveAll={removeAllFromCart}
          onCheckout={beginCheckout}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      {isCheckoutOpen && (
        <CheckoutDialog
          cartItems={cartItems}
          cartLength={cart.length}
          total={total}
          getQuantityFor={getQuantityFor}
          onCancel={() => setIsCheckoutOpen(false)}
          onConfirm={confirmPurchase}
        />
      )}

      {purchaseConfirmation && (
        <ConfirmationDialog
          purchase={purchaseConfirmation}
          onClose={() => setPurchaseConfirmation(null)}
        />
      )}
    </main>
  );
};

export default ProjectStorePage;
