import { useState } from 'react';
import { Form, redirect, useActionData, useNavigation } from 'react-router-dom';
import { createOrder } from '../../services/apiRestaurant';
import Button from '../../ui/Button';
import EmptyCart from '../cart/EmptyCart';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getCart, getTotalCartPrice } from '../cart/cartSlice';
import store from '../../store';
import { formatCurrency } from '../../utils/helpers';
import { fetchAddress } from '../user/userSlice';

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

const labelClass = 'text-sm font-medium text-stone-700 sm:basis-40';
const errorClass = 'mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700 ring-1 ring-red-100';

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);

  const isLoadingAddress = addressStatus === 'loading';

  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const formErrors = useActionData();
  const dispatch = useDispatch();

  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const hasPosition = position.latitude && position.longitude;

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="eyebrow">Checkout</p>
      <h2 className="page-title">Ready to order? Let&apos;s go!</h2>

      <Form method="POST" className="card mt-6 space-y-5 rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="customer" className={labelClass}>
            First name
          </label>
          <div className="grow">
            <input
              id="customer"
              className="input"
              type="text"
              name="customer"
              defaultValue={username}
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <label htmlFor="phone" className={`${labelClass} sm:pt-3`}>
            Phone number
          </label>
          <div className="grow">
            <input id="phone" className="input" type="tel" name="phone" required />
            {formErrors?.phone && <p className={errorClass}>{formErrors.phone}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <label htmlFor="address" className={`${labelClass} sm:pt-3`}>
            Address
          </label>
          <div className="relative grow">
            <input
              id="address"
              className={`input ${hasPosition ? '' : 'pr-36 md:pr-40'}`}
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
            />

            {!hasPosition && (
              <span className="absolute right-[3px] top-[3px] z-10 md:right-[5px] md:top-[5px]">
                <Button
                  disabled={isLoadingAddress}
                  type="small"
                  onClick={(e) => {
                    e.preventDefault();
                    dispatch(fetchAddress());
                  }}
                >
                  {isLoadingAddress ? 'Locating…' : '📍 Get position'}
                </Button>
              </span>
            )}

            {addressStatus === 'error' && <p className={errorClass}>{errorAddress}</p>}
          </div>
        </div>

        <label
          htmlFor="priority"
          className="flex cursor-pointer items-start gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 transition-colors hover:border-yellow-400 has-[:checked]:border-yellow-400 has-[:checked]:bg-yellow-50"
        >
          <input
            className="mt-0.5 h-5 w-5 shrink-0 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <span>
            <span className="block font-semibold text-stone-800">
              ⚡ Give your order priority
            </span>
            <span className="block text-sm text-stone-500">
              Jump the queue for an extra 20% (
              {formatCurrency(totalCartPrice * 0.2)})
            </span>
          </span>
        </label>

        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        <input
          type="hidden"
          name="position"
          value={hasPosition ? `${position.latitude},${position.longitude}` : ''}
        />

        <div className="flex flex-col gap-4 border-t border-stone-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-stone-500">Total to pay on delivery</p>
            <p className="font-mono text-2xl font-bold text-stone-800">
              {formatCurrency(totalPrice)}
            </p>
          </div>

          <Button disabled={isSubmitting || isLoadingAddress} type="primary">
            {isSubmitting ? 'Placing order…' : 'Order now →'}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === 'true',
  };

  const errors = {};
  if (!isValidPhone(order.phone))
    errors.phone =
      'Please give us your correct phone number. We might need it to contact you.';

  if (Object.keys(errors).length > 0) return errors;

  // If everything is okay, create new order and redirect
  const newOrder = await createOrder(order);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
