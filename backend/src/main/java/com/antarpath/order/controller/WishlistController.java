package com.antarpath.order.controller;

import com.antarpath.order.model.WishlistItem;
import com.antarpath.order.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @GetMapping("/{userId}")
    public ResponseEntity<List<WishlistItem>> getWishlist(@PathVariable Long userId) {
        return ResponseEntity.ok(wishlistService.getWishlist(userId));
    }

    @PostMapping("/toggle")
    public ResponseEntity<?> toggleWishlist(@RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        Long productId = request.get("productId");

        boolean added = wishlistService.toggleWishlist(userId, productId);
        return ResponseEntity.ok(Map.of("added", added));
    }
}
