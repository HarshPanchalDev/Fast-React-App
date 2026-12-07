import { useSelector } from 'react-redux';
import { formatCurrency } from '../../utils/helpers';
import DeleteItem from './DeleteItem';
import UpdateItemQuantity from './UpdateItemQuantity';
import { getCurrentQuantityById } from './cartSlice';

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));

  return (
    <li className="flex flex-col gap-3 px-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-3 font-medium text-stone-800">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-yellow-100 px-1.5 text-xs font-bold text-yellow-800">
          {quantity}&times;
        </span>
        {name}
      </p>
      <div className="flex items-center justify-between gap-4 sm:gap-6">
        <p className="font-mono text-sm font-bold text-stone-800 sm:w-20 sm:text-right">
          {formatCurrency(totalPrice)}
        </p>

        <UpdateItemQuantity pizzaId={pizzaId} currentQuantity={currentQuantity} />
        <DeleteItem pizzaId={pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
