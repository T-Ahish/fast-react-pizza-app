import { useFetcher } from 'react-router';
import Button from '../../ui/Button';
import { updateOrder } from '../../services/apiRestaurant';

function OrderPriority() {
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="PATCH" className="text-right">
      <Button type="primary">Mark as Priority</Button>
    </fetcher.Form>
  );
}

export function action({ request, params }) {
  const data = { priority: true };
  updateOrder(params.id, data);
  return null;
}

export default OrderPriority;
