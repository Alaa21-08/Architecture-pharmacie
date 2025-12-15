package com.pharmacy.produit.repository;

import com.pharmacy.produit.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.data.rest.core.annotation.RestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.math.BigDecimal;
import java.util.List;

@RepositoryRestResource(path = "products", collectionResourceRel = "products")
@CrossOrigin(origins = "*")
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Find products by category
    @RestResource(path = "by-category", rel = "by-category")
    Page<Product> findByCategory(@Param("category") String category, Pageable pageable);
    
    // Find products in stock
    @RestResource(path = "in-stock", rel = "in-stock")
    @Query("SELECT p FROM Product p WHERE p.stockQuantity > 0")
    Page<Product> findInStock(Pageable pageable);
    
    // Find products by name containing (search)
    @RestResource(path = "search", rel = "search")
    Page<Product> findByNameContainingIgnoreCase(@Param("name") String name, Pageable pageable);
    
    // Find products by price range
    @RestResource(path = "by-price-range", rel = "by-price-range")
    Page<Product> findByPriceBetween(
        @Param("minPrice") BigDecimal minPrice, 
        @Param("maxPrice") BigDecimal maxPrice, 
        Pageable pageable
    );
    
    // Find products requiring prescription
    @RestResource(path = "prescription-required", rel = "prescription-required")
    Page<Product> findByPrescriptionRequired(
        @Param("required") Boolean required, 
        Pageable pageable
    );
    
    // Find products by manufacturer
    @RestResource(path = "by-manufacturer", rel = "by-manufacturer")
    Page<Product> findByManufacturerContainingIgnoreCase(
        @Param("manufacturer") String manufacturer, 
        Pageable pageable
    );
    
    // Get all categories (custom query)
    @Query("SELECT DISTINCT p.category FROM Product p ORDER BY p.category")
    List<String> findAllCategories();
}
