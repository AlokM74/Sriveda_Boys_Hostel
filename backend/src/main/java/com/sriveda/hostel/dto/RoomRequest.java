package com.sriveda.hostel.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record RoomRequest(
        @NotBlank(message = "Room number is required")
        @Size(max = 20, message = "Room number must be at most 20 characters")
        String roomNumber,

        @NotNull(message = "Sharing capacity is required")
        @Min(value = 2, message = "Sharing capacity must be between 2 and 6")
        @Max(value = 6, message = "Sharing capacity must be between 2 and 6")
        Integer sharingCapacity,

        @NotNull(message = "Total beds is required")
        @Min(value = 1, message = "Total beds must be at least 1")
        Integer totalBeds,

        @Min(value = 0, message = "Occupied beds cannot be negative")
        Integer occupiedBeds,

        @NotNull(message = "Monthly rent is required")
        @DecimalMin(value = "0.0", inclusive = false, message = "Monthly rent must be greater than 0")
        BigDecimal monthlyRent,

        @Size(max = 1000) String description,
        @Size(max = 500) String amenities,
        @Size(max = 500) String imageUrl) {
}
