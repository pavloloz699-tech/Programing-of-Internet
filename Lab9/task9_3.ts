// Оголошення Enum для статусів
enum OrderStatus {
  Pending = "PENDING",
  Processing = "PROCESSING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED"
}

// Union Type для ідентифікатора замовлення (може бути числом або рядком)
type OrderID = number | string;

interface Order {
  id: OrderID;
  customer: string;
  status: OrderStatus;
}

// Функція зміни статусу замовлення
function updateOrderStatus(order: Order, newStatus: OrderStatus): void {
  order.status = newStatus;
  console.log(`Замовлення #${order.id} змінило статус на: ${order.status}`);
}

// Тестування роботи
const myOrder: Order = {
  id: "ORD-9921",
  customer: "Іван Петренко",
  status: OrderStatus.Pending
};

updateOrderStatus(myOrder, OrderStatus.Processing);
updateOrderStatus(myOrder, OrderStatus.Shipped);
