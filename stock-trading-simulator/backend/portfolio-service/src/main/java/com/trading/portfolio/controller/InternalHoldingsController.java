package com.trading.portfolio.controller;

import com.trading.portfolio.dto.HoldingInternalResponse;
import com.trading.portfolio.repository.HoldingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/portfolio/internal")
@RequiredArgsConstructor
public class InternalHoldingsController {

    private final HoldingRepository holdingRepository;

    @GetMapping("/{userId}/holdings/{symbol}")
    public ResponseEntity<HoldingInternalResponse> getHolding(
            @PathVariable Long userId, @PathVariable String symbol) {

        return holdingRepository.findByUserIdAndStockSymbol(userId, symbol)
                .map(h -> ResponseEntity.ok(new HoldingInternalResponse(h.getUserId(), h.getStockSymbol(), h.getQuantity(), h.getAvgBuyPrice())))
                .orElseGet(() -> ResponseEntity.ok(new HoldingInternalResponse(userId, symbol, 0L, BigDecimal.ZERO)));
    }
}
