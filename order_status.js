"use strict";
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "PENDING";
    OrderStatus["Processing"] = "PROCESSING";
    OrderStatus["Shipped"] = "SHIPPED";
    OrderStatus["Delivered"] = "DELIVERED";
    OrderStatus["Cancelled"] = "CANCELLED";
})(OrderStatus || (OrderStatus = {}));
function getOrderStatusMessage(order) {
    return `Order ${order.id} for ${order.customerName} is ${order.status.toLowerCase()}.`;
}
const orders = [
    {
        id: 1001,
        customerName: "Alex",
        status: OrderStatus.Shipped,
    },
    {
        id: 1002,
        customerName: "Maria",
        status: OrderStatus.Cancelled,
    },
    {
        id: 1003,
        customerName: "Jordan",
        status: OrderStatus.Pending,
    },
    {
        id: 1004,
        customerName: "Sam",
        status: OrderStatus.Processing,
    },
    {
        id: 1005,
        customerName: "Taylor",
        status: OrderStatus.Delivered,
    },
];
for (const order of orders) {
    console.log(getOrderStatusMessage(order));
}
