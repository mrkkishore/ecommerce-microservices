package com.ecommerce.product.repository;

import com.ecommerce.product.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

/**
 * Repository for performing CRUD operations on Product entities.
 * Extends JpaRepository to inherit standard database operations.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * Searches for products whose name contains the given string (case-insensitive).
     *
     * @param name the search term
     * @return list of matching products
     */
    List<Product> findByNameContainingIgnoreCase(String name);

    /**
     * Finds products with a price within the specified range (inclusive).
     *
     * @param minPrice the minimum price
     * @param maxPrice the maximum price
     * @return list of products within the price range
     */
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);

    /**
     * Finds products with stock quantity greater than the given threshold.
     *
     * @param minStock the minimum stock threshold (exclusive)
     * @return list of products with sufficient stock
     */
    List<Product> findByStockGreaterThan(Integer minStock);
}
