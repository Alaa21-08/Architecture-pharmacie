package com.pharmacy.livraison.controller;

import com.pharmacy.livraison.entity.Delivery;
import com.pharmacy.livraison.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/deliveries")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class DeliveryController {
    
    private final DeliveryService deliveryService;
    
    @PostMapping
    public ResponseEntity<Delivery> createDelivery(@RequestBody Delivery delivery) {
        return ResponseEntity.ok(deliveryService.createDelivery(delivery));
    }
    
    @GetMapping("/tracking/{trackingNumber}")
    public ResponseEntity<Delivery> trackDelivery(@PathVariable String trackingNumber) {
        return ResponseEntity.ok(deliveryService.getDeliveryByTrackingNumber(trackingNumber));
    }
    
    @GetMapping("/order/{orderId}")
    public ResponseEntity<Delivery> getDeliveryByOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(deliveryService.getDeliveryByOrderId(orderId));
    }
    
    @PutMapping("/tracking/{trackingNumber}/status")
    public ResponseEntity<Delivery> updateStatus(
            @PathVariable String trackingNumber,
            @RequestParam Delivery.DeliveryStatus status,
            @RequestParam String location) {
        return ResponseEntity.ok(deliveryService.updateStatus(trackingNumber, status, location));
    }
}
