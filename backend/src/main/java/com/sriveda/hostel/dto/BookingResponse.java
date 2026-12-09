package com.sriveda.hostel.dto;

import com.sriveda.hostel.entity.enums.BookingStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record BookingResponse(
        Long id,
        String referenceNumber,
        String customerName,
        String mobileNumber,
        String email,
        Integer sharingType,
        Integer bedsRequired,
        LocalDate joiningDate,
        String message,
        BookingStatus bookingStatus,
        Long allocatedRoomId,
        String allocatedRoomNumber,
        String adminRemarks,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
