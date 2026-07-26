import { Link } from 'react-router';
import OrderSearch from '../features/order/OrderSearch';
import UserName from '../features/user/UserName';

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-taupe-300 bg-rose-500 px-4 py-3 text-center uppercase sm:px-6">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co.
      </Link>

      <OrderSearch />

      <UserName />
    </header>
  );
}

export default Header;
