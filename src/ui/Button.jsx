import { Link } from 'react-router-dom';

function Button({ children, disabled, to, type, onClick }) {
  const base =
    'rounded-full bg-yellow-400 font-semibold uppercase tracking-wide text-stone-900 shadow-sm shadow-yellow-500/20 transition-all duration-300 hover:bg-yellow-300 hover:shadow-md focus:outline-none focus-visible:ring focus-visible:ring-yellow-300 focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-yellow-400';

  const styles = {
    primary: base + ' inline-block px-5 py-3 text-sm md:px-7 md:py-3.5',
    small: base + ' inline-block px-4 py-2 text-xs md:px-5 md:py-2.5',
    round:
      base +
      ' inline-flex h-8 w-8 items-center justify-center text-base md:h-9 md:w-9',
    secondary:
      'inline-block rounded-full border-2 border-stone-300 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-stone-500 transition-all duration-300 hover:border-stone-800 hover:bg-stone-800 hover:text-white focus:outline-none focus-visible:ring focus-visible:ring-stone-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed md:px-6 md:py-3',
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );

  if (onClick)
    return (
      <button onClick={onClick} disabled={disabled} className={styles[type]}>
        {children}
      </button>
    );

  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
