package com.ecommerce.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.repository.ProductRepository;

@RestController
@CrossOrigin("*")
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ================= ADD PRODUCT =================
    @PostMapping
    public Product addProduct(@RequestBody Product product) {

        return productRepository.save(product);
    }

    // ================= GET ALL PRODUCTS =================
    @GetMapping
    public List<Product> getAllProducts() {

        return productRepository.findAll();
    }

    // ================= UPDATE PRODUCT =================
    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @RequestBody Product updatedProduct) {

        Product product =
                productRepository.findById(id).orElse(null);

        if(product != null) {

            product.setName(updatedProduct.getName());

            product.setPrice(updatedProduct.getPrice());

            product.setDescription(
                    updatedProduct.getDescription()
            );

            return productRepository.save(product);
        }

        return null;
    }

    // ================= DELETE PRODUCT =================
    @DeleteMapping("/{id}")
    public String deleteProduct(
            @PathVariable Long id) {

        productRepository.deleteById(id);

        return "Product Deleted";
    }
}