package com.grocery.service;

import com.grocery.entity.Order;
import com.grocery.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private com.grocery.repository.ProductRepository productRepository;

    public Order placeOrder(Order order) {
        if (order.getItems() != null) {
            order.getItems().forEach(item -> {
                com.grocery.entity.Product product = productRepository.findById(item.getProductId())
                        .orElseThrow(() -> new RuntimeException("Product not found"));
                if (Boolean.TRUE.equals(product.getIsDailyNeed())) {
                    throw new RuntimeException(
                            "Daily Need products cannot be purchased through normal checkout. Please subscribe.");
                }
                item.setId(null); // Ensure new insertion for items mapping
            });
        }
        order.setOrderDate(LocalDateTime.now());
        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }
}
