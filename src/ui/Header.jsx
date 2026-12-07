import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className="z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-lg shadow-sm shadow-yellow-500/30">
            🍕
          </span>
          <span className="hidden font-display text-lg font-extrabold tracking-tight text-stone-800 sm:block">
            Fast React Pizza
          </span>
        </Link>

        <SearchOrder />
        <Username />
      </div>
    </header>
  );
}

export default Header;
