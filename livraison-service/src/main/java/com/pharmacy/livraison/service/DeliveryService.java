package com.pharmacy.livraison.service;

import com.pharmacy.livraison.entity.Delivery;
import com.pharmacy.livraison.entity.DeliveryHistory;
import com.pharmacy.livraison.repository.DeliveryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDate;

@Service
public class DeliveryService {
    
    private static final Logger log = LoggerFactory.getLogger(DeliveryService.class);

    private final DeliveryRepository deliveryRepository;
    private final GeolocationService geolocationService;
    
    public DeliveryService(DeliveryRepository deliveryRepository, GeolocationService geolocationService) {
        this.deliveryRepository = deliveryRepository;
        this.geolocationService = geolocationService;
    }
    
    @Transactional
    public Delivery createDelivery(Delivery delivery) {
        log.info("Creating delivery for order: {}", delivery.getOrderId());
        
        // Generate tracking number
        delivery.setTrackingNumber("PH" + System.currentTimeMillis());
        
        // Get coordinates from address
        GeolocationService.Coordinates coords = geolocationService.getCoordinates(
            delivery.getDeliveryAddress() + ", " + delivery.getCity() + " " + delivery.getPostalCode()
        );
        
        delivery.setLatitude(coords.getLatitude());
        delivery.setLongitude(coords.getLongitude());
        
        // Set estimated delivery (3 days from now)
        delivery.setEstimatedDeliveryDate(LocalDate.now().plusDays(3));
        
        // Add initial history
        delivery.addHistory(new DeliveryHistory(
            Delivery.DeliveryStatus.PREPARING, 
            "Entrepôt Central", 
            "Commande reçue et en cours de préparation"
        ));
        
        return deliveryRepository.save(delivery);
    }
    
    public Delivery getDeliveryByTrackingNumber(String trackingNumber) {
        return deliveryRepository.findByTrackingNumber(trackingNumber)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));
    }
    
    public Delivery getDeliveryByOrderId(Long orderId) {
        return deliveryRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Delivery not found for order"));
    }
    
    @Transactional
    public Delivery updateStatus(String trackingNumber, Delivery.DeliveryStatus newStatus, String location) {
        Delivery delivery = getDeliveryByTrackingNumber(trackingNumber);
        
        delivery.setStatus(newStatus);
        delivery.addHistory(new DeliveryHistory(newStatus, location, "Statut mis à jour"));
        
        if (newStatus == Delivery.DeliveryStatus.DELIVERED) {
            delivery.setActualDeliveryDate(java.time.LocalDateTime.now());
        }
        
        return deliveryRepository.save(delivery);
    }
}
