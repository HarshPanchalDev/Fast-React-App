import { useLoaderData } from 'react-router-dom';
import { getMenu } from '../../services/apiRestaurant';
import MenuItem from './MenuItem';

function Menu() {
  const menu = useLoaderData();

  return (
    <div className="px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="eyebrow">Our menu</p>
          <h2 className="page-title">Pick your pizza</h2>
        </div>
        <p className="text-sm text-stone-500">
          {menu.length} pizzas · baked to order
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {menu.map((pizza) => (
          <MenuItem pizza={pizza} key={pizza.id} />
        ))}
      </ul>
    </div>
  );
}

export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
