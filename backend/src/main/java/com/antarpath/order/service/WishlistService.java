package com.antarpath.order.service;

import com.antarpath.order.model.WishlistItem;
import com.antarpath.order.model.Product;
import com.antarpath.order.model.User;
import com.antarpath.order.repository.WishlistItemRepository;
import com.antarpath.order.repository.ProductRepository;
import com.antarpath.order.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WishlistService {

    @Autowired
    private WishlistItemRepository wishlistItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    public List<WishlistItem> getWishlist(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        return wishlistItemRepository.findByUser(user);
    }

    public boolean toggleWishlist(Long userId, Long productId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Optional<WishlistItem> existingItem = wishlistItemRepository.findByUserAndProduct(user, product);

        if (existingItem.isPresent()) {
            wishlistItemRepository.delete(existingItem.get());
            return false; // Removed
        } else {
            WishlistItem newItem = new WishlistItem();
            newItem.setUser(user);
            newItem.setProduct(product);
            wishlistItemRepository.save(newItem);
            return true; // Added
        }
    }
}
