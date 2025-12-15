package com.pharmacy.commande.service;

import com.pharmacy.commande.client.ProductClient;
import com.pharmacy.commande.dto.ProductDTO;
import com.pharmacy.commande.entity.Order;
import com.pharmacy.commande.entity.OrderItem;
import com.pharmacy.commande.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final ProductClient productClient;
    
    @Transactional
    public Order createOrder(Order order) {
        log.info("Creating new order for customer: {}", order.getCustomerEmail());
        
        BigDecimal totalAmount = BigDecimal.ZERO;
        
        // Verify stock for all items
        for (OrderItem item : order.getItems()) {
            try {
                ProductDTO product = productClient.getProductById(item.getProductId());
                
                if (product == null) {
                    throw new RuntimeException("Product not found: " + item.getProductId());
                }
                
                if (!product.hasStock(item.getQuantity())) {
                    throw new RuntimeException("Insufficient stock for product: " + product.getName());
                }
                
                // Ensure price consistency from server source of truth
                item.setUnitPrice(product.getPrice());
                item.setProductName(product.getName());
                item.setSubtotal(product.getPrice().multiply(new BigDecimal(item.getQuantity())));
                
                totalAmount = totalAmount.add(item.getSubtotal());
                
                // Note: Logic to actually decrement stock in product-service should typically 
                // happen here, but would require a POST/PUT endpoint on product-service 
                // which Spring Data REST exposes. For simplicity in this demo, we just check stock.
                
            } catch (Exception e) {
                log.error("Error verifying product {}", item.getProductId(), e);
                throw new RuntimeException("Could not verify product availability: " + e.getMessage());
            }
        }
        
        order.setTotalAmount(totalAmount);
        order.setStatus(Order.OrderStatus.CONFIRMED); // Auto-confirm for demo
        
        // Ensure bidirectional relationship
        order.getItems().forEach(item -> item.setOrder(order));
        
        return orderRepository.save(order);
    }
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    
    public List<Order> getOrdersByCustomerAsc(String email) {
        return orderRepository.findByCustomerEmailOrderByCreatedAtDesc(email);
    }
}
