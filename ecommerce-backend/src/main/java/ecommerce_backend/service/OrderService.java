package ecommerce_backend.service;

import ecommerce_backend.entity.Order;
import ecommerce_backend.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    public Order updateOrder(Long id, Order orderDetails) {

        Optional<Order> existingOrder =
                orderRepository.findById(id);

        if (existingOrder.isPresent()) {

            Order order = existingOrder.get();

            order.setCustomerName(orderDetails.getCustomerName());
            order.setEmail(orderDetails.getEmail());
            order.setPhone(orderDetails.getPhone());
            order.setAddress(orderDetails.getAddress());
            order.setPaymentMethod(orderDetails.getPaymentMethod());
            order.setTotalAmount(orderDetails.getTotalAmount());

            return orderRepository.save(order);
        }

        return null;
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }

}