import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import { getCartTotalPrice, getCartTotalQuantity } from './cartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const quantity = useSelector(getCartTotalQuantity);
  const total = useSelector(getCartTotalPrice);

  if (quantity === 0) return null;

  return (
    <div className="flex items-center justify-between bg-taupe-800 px-4 py-4 text-sm text-taupe-100 uppercase sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-taupe-200 sm:space-x-6">
        <span>{quantity} pizzas</span>
        <span>{formatCurrency(total)}</span>
      </p>
      <Link to="/cart">Open Cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
