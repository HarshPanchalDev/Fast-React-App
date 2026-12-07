import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!totalCartQuantity) return null;

  return (
    <div className="bg-stone-900 text-stone-100">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <p className="flex items-center gap-3 text-sm sm:text-base">
          <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-yellow-400 px-2 text-sm font-bold text-stone-900">
            {totalCartQuantity}
          </span>
          <span className="text-stone-300">
            {totalCartQuantity === 1 ? "pizza" : "pizzas"} ·{" "}
            <span className="font-semibold text-white">
              {formatCurrency(totalCartPrice)}
            </span>
          </span>
        </p>
        <Link
          to="/cart"
          className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-yellow-300"
        >
          Open cart &rarr;
        </Link>
      </div>
    </div>
  );
}

export default CartOverview;
