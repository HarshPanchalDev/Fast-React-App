// Test ID: IIDSAT

import OrderItem from './OrderItem';

import { useFetcher, useLoaderData } from 'react-router-dom';
import { getOrder } from '../../services/apiRestaurant';
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from '../../utils/helpers';
import { useEffect } from 'react';
import UpdateOrder from './UpdateOrder';

function Order() {
  const order = useLoaderData();

  const fetcher = useFetcher();

  useEffect(
    function () {
      if (!fetcher.data && fetcher.state === 'idle') fetcher.load('/menu');
    },
    [fetcher]
  );

  // Everyone can search for all orders, so for privacy reasons we're gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;

  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Order status</p>
          <h2 className="page-title">
            Order <span className="font-mono text-2xl sm:text-3xl">#{id}</span>
          </h2>
        </div>

        <div className="flex gap-2">
          {priority && (
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-700">
              ⚡ Priority
            </span>
          )}
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-700">
            {status} order
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-stone-900 px-6 py-5 text-white">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{deliveryIn >= 0 ? '🛵' : '✅'}</span>
          <p className="text-lg font-semibold">
            {deliveryIn >= 0
              ? `Only ${deliveryIn} minutes left`
              : 'Order should have arrived'}
          </p>
        </div>
        <p className="text-xs text-stone-400">
          Estimated delivery: {formatDate(estimatedDelivery)}
        </p>
      </div>

      <ul className="card divide-y divide-stone-100 px-5">
        {cart.map((item) => (
          <OrderItem
            item={item}
            key={item.pizzaId}
            isLoadingIngredients={fetcher.state === 'loading'}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId)
                ?.ingredients ?? []
            }
          />
        ))}
      </ul>

      <div className="card space-y-2 p-5">
        <div className="flex justify-between text-sm text-stone-500">
          <span>Pizzas</span>
          <span className="font-mono">{formatCurrency(orderPrice)}</span>
        </div>
        {priority && (
          <div className="flex justify-between text-sm text-stone-500">
            <span>Priority</span>
            <span className="font-mono">{formatCurrency(priorityPrice)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-stone-100 pt-3 font-bold text-stone-800">
          <span>To pay on delivery</span>
          <span className="font-mono text-lg">
            {formatCurrency(orderPrice + priorityPrice)}
          </span>
        </div>
      </div>

      {!priority && <UpdateOrder order={order} />}
    </div>
  );
}

export async function loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}

export default Order;
