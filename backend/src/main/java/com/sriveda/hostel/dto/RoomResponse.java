package com.sriveda.hostel.dto;

import com.sriveda.hostel.entity.enums.AvailabilityStatus;

import java.math.BigDecimal;
import java.util.List;

public record RoomResponse(
        Long id,
        String roomNumber,
        Integer sharingCapacity,
        String sharingLabel,
        Integer totalBeds,
        Integer occupiedBeds,
        Integer availableBeds,
        BigDecimal monthlyRent,
        String description,
        List<String> amenities,
        AvailabilityStatus availabilityStatus,
        String imageUrl) {
}
