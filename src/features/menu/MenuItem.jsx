import { useDispatch, useSelector } from 'react-redux';
import Button from '../../ui/Button';
import { formatCurrency } from '../../utils/helpers';
import { addItem, getCurrentQuantityById } from '../cart/cartSlice';
import DeleteItem from '../cart/DeleteItem';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';

function MenuItem({ pizza }) {
  const dispatch = useDispatch();
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice,
    };
    dispatch(addItem(newItem));
  }

  return (
    <li
      className={`card group flex flex-col overflow-hidden transition duration-300 ${
        soldOut ? '' : 'hover:-translate-y-1 hover:shadow-lg'
      } ${isInCart ? 'ring-2 ring-yellow-400' : ''}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={imageUrl}
          alt={name}
          className={`h-full w-full object-cover transition duration-500 ${
            soldOut ? 'opacity-60 grayscale' : 'group-hover:scale-105'
          }`}
        />
        {soldOut ? (
          <span className="absolute left-3 top-3 rounded-full bg-stone-800/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Sold out
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-sm font-bold text-stone-800 shadow">
            {formatCurrency(unitPrice)}
          </span>
        )}
      </div>

      <div className="flex grow flex-col p-4">
        <h3 className="font-semibold text-stone-800">{name}</h3>
        <p className="mt-1 text-sm capitalize text-stone-500">
          {ingredients.join(', ')}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          {isInCart && (
            <>
              <UpdateItemQuantity pizzaId={id} currentQuantity={currentQuantity} />
              <DeleteItem pizzaId={id} />
            </>
          )}

          {!soldOut && !isInCart && (
            <Button type="small" onClick={handleAddToCart}>
              Add to cart
            </Button>
          )}

          {soldOut && (
            <p className="text-sm text-stone-400">Currently unavailable</p>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
