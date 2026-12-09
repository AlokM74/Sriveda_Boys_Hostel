package com.sriveda.hostel.dto;

import com.sriveda.hostel.entity.enums.AvailabilityStatus;

import java.math.BigDecimal;

/** Live availability summary for one sharing category (2-6). */
public record RoomTypeAvailabilityResponse(
        Integer sharingCapacity,
        String sharingLabel,
        long totalRooms,
        long totalBeds,
        long occupiedBeds,
        long availableBeds,
        BigDecimal minMonthlyRent,
        BigDecimal maxMonthlyRent,
        AvailabilityStatus availabilityStatus) {
}
