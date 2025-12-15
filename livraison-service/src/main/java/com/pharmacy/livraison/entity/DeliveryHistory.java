package com.pharmacy.livraison.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "delivery_status_history")
public class DeliveryHistory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "delivery_id", nullable = false)
    @JsonIgnore
    private Delivery delivery;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Delivery.DeliveryStatus status;
    
    private String location;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    public DeliveryHistory() {}

    public DeliveryHistory(Long id, Delivery delivery, Delivery.DeliveryStatus status, String location, String notes, LocalDateTime createdAt) {
        this.id = id;
        this.delivery = delivery;
        this.status = status;
        this.location = location;
        this.notes = notes;
        this.createdAt = createdAt;
    }

    public DeliveryHistory(Delivery.DeliveryStatus status, String location, String notes) {
        this.status = status;
        this.location = location;
        this.notes = notes;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Delivery getDelivery() { return delivery; }
    public void setDelivery(Delivery delivery) { this.delivery = delivery; }
    public Delivery.DeliveryStatus getStatus() { return status; }
    public void setStatus(Delivery.DeliveryStatus status) { this.status = status; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
