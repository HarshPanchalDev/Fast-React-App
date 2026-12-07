import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';

function EmptyCart() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <div className="card mt-8 rounded-3xl px-6 py-14 text-center">
        <div className="text-5xl">🛒</div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-stone-800">
          Your cart is empty
        </h2>
        <p className="mt-2 text-stone-500">
          Start adding some delicious pizzas. They won&apos;t bake themselves!
        </p>
        <div className="mt-6">
          <Button to="/menu" type="primary">
            Browse the menu
          </Button>
        </div>
      </div>
    </div>
  );
}

export default EmptyCart;
