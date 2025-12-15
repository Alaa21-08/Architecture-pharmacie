package com.pharmacy.livraison.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Duration;

@Service
public class GeolocationService {
    
    private static final Logger log = LoggerFactory.getLogger(GeolocationService.class);
    
    private final WebClient.Builder webClientBuilder;
    
    @Value("${application.config.geolocation-api-url}")
    private String geolocationApiUrl;
    
    public GeolocationService(WebClient.Builder webClientBuilder) {
        this.webClientBuilder = webClientBuilder;
    }
    
    public Coordinates getCoordinates(String address) {
        try {
            log.info("Fetching coordinates for address: {}", address);
            
            // Using OpenStreetMap Nominatim API
            // Format: https://nominatim.openstreetmap.org/search?q={address}&format=json&limit=1
            
            JsonNode response = webClientBuilder.baseUrl(geolocationApiUrl).build()
                    .get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/search")
                            .queryParam("q", address)
                            .queryParam("format", "json")
                            .queryParam("limit", 1)
                            .build())
                    .header("User-Agent", "OnlinePharmacyApp/1.0")
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .timeout(Duration.ofSeconds(5))
                    .block();
            
            if (response != null && response.isArray() && !response.isEmpty()) {
                JsonNode firstResult = response.get(0);
                double lat = firstResult.path("lat").asDouble();
                double lon = firstResult.path("lon").asDouble();
                return new Coordinates(lat, lon);
            }
            
        } catch (Exception e) {
            log.error("Error fetching coordinates: {}", e.getMessage());
        }
        
        // Return default coordinates (Paris) if search fails
        return new Coordinates(48.8566, 2.3522);
    }
    
    public static class Coordinates {
        private final double latitude;
        private final double longitude;
        
        public Coordinates(double latitude, double longitude) {
            this.latitude = latitude;
            this.longitude = longitude;
        }

        public double getLatitude() {
            return latitude;
        }

        public double getLongitude() {
            return longitude;
        }
    }
}
