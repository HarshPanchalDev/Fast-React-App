import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getCart, getTotalCartPrice } from './cartSlice';
import { formatCurrency } from '../../utils/helpers';

function Cart() {
  const username = useSelector((state) => state.user.username);

  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <p className="eyebrow mt-6">Your order</p>
      <h2 className="page-title">Your cart, {username}</h2>

      <div className="card mt-6 p-2 sm:p-4">
        <ul className="divide-y divide-stone-100">
          {cart.map((item) => (
            <CartItem item={item} key={item.pizzaId} />
          ))}
        </ul>

        <div className="mt-2 flex items-center justify-between border-t border-stone-200 px-3 pb-2 pt-4">
          <span className="text-sm font-medium text-stone-500">Subtotal</span>
          <span className="font-mono text-lg font-bold text-stone-800">
            {formatCurrency(totalCartPrice)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button to="/order/new" type="primary">
          Order pizzas &rarr;
        </Button>

        <Button type="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
