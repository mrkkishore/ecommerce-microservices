package com.ecommerce.product.service;

import com.ecommerce.product.dto.CreateProductRequest;
import com.ecommerce.product.dto.ProductResponse;
import com.ecommerce.product.model.Product;
import com.ecommerce.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for product catalogue operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ProductService {

    private final ProductRepository productRepository;

    /**
     * Creates a new product in the catalogue.
     *
     * @param request the product creation payload
     * @return the created product as a response DTO
     */
    public ProductResponse createProduct(CreateProductRequest request) {
        log.info("Creating product: {}", request.getName());
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .sku(request.getSku())
                .categoryId(request.getCategoryId())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();
        Product saved = productRepository.save(product);
        log.info("Product created with id: {}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Retrieves a product by its unique ID.
     *
     * @param id the product's ID
     * @return the product as a response DTO
     * @throws RuntimeException if no product exists with the given ID
     */
    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {
        log.info("Fetching product with id: {}", id);
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return toResponse(product);
    }

    /**
     * Retrieves all products in the catalogue.
     *
     * @return list of all products as response DTOs
     */
    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts() {
        log.info("Fetching all products");
        return productRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Searches for products whose name contains the given term (case-insensitive).
     *
     * @param name the search term
     * @return list of matching products as response DTOs
     */
    @Transactional(readOnly = true)
    public List<ProductResponse> searchByName(String name) {
        log.info("Searching products by name: {}", name);
        return productRepository.findByNameContainingIgnoreCase(name).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Updates an existing product's details.
     *
     * @param id      the ID of the product to update
     * @param request the updated product payload
     * @return the updated product as a response DTO
     * @throws RuntimeException if no product exists with the given ID
     */
    public ProductResponse updateProduct(Long id, CreateProductRequest request) {
        log.info("Updating product with id: {}", id);
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setSku(request.getSku());
        product.setCategoryId(request.getCategoryId());
        if (request.getIsActive() != null) {
            product.setIsActive(request.getIsActive());
        }
        Product updated = productRepository.save(product);
        log.info("Product updated with id: {}", updated.getId());
        return toResponse(updated);
    }

    /**
     * Adjusts the stock of a product by a delta amount.
     *
     * @param id       the ID of the product
     * @param quantity the delta to apply (positive to add, negative to deduct)
     * @return the updated product as a response DTO
     * @throws RuntimeException         if no product exists with the given ID
     * @throws IllegalArgumentException if the resulting stock would be negative
     */
    public ProductResponse updateStock(Long id, Integer quantity) {
        log.info("Updating stock for product id: {} by {}", id, quantity);
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        int newStock = product.getStock() + quantity;
        if (newStock < 0) {
            throw new IllegalArgumentException("Insufficient stock for product id: " + id);
        }
        product.setStock(newStock);
        return toResponse(productRepository.save(product));
    }

    /**
     * Deletes a product from the catalogue.
     *
     * @param id the ID of the product to delete
     * @throws RuntimeException if no product exists with the given ID
     */
    public void deleteProduct(Long id) {
        log.info("Deleting product with id: {}", id);
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
        log.info("Product deleted with id: {}", id);
    }

    private ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .categoryId(product.getCategoryId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .sku(product.getSku())
                .isActive(product.getIsActive())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
