import { Link } from 'react-router';

function Button({ children, disabled = false, to, type, onClick }) {
  const base =
    'text-sm inline-block rounded-full bg-rose-500 font-semibold tracking-wide text-taupe-900 uppercase transition-colors duration-300 hover:bg-rose-400 focus:bg-rose-400 focus:ring focus:ring-rose-400 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed';

  const style = {
    primary: base + ' px-4 py-3 md:px-6 md:py-4',
    small: base + ' px-4 py-2 md:px-5 md:py-2.5 text-xs',
    round: base + ' px-2.5 py-1 md:px-3.5 md:py-2 text-sm',
    secondary:
      'text-sm inline-block rounded-full border-2 border-taupe-300 font-semibold tracking-wide text-taupe-500 uppercase transition-colors duration-300 hover:bg-taupe-300 hover:text-taupe-800 focus:bg-taupe-300 focus:ring focus:ring-taupe-400 focus:text-taupe-800 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5',
  };

  if (to)
    return (
      <Link className={style[type]} to={to}>
        {children}
      </Link>
    );

  if (onClick) {
    return (
      <button className={style[type]} onClick={onClick} disabled={disabled}>
        {children}
      </button>
    );
  }

  return (
    <button className={style[type]} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
