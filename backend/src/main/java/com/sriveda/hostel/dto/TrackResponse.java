package com.sriveda.hostel.dto;

import com.sriveda.hostel.entity.enums.BookingStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** Customer-safe view of an enquiry (no email or mobile number). */
public record TrackResponse(
        String referenceNumber,
        String customerName,
        Integer sharingType,
        Integer bedsRequired,
        LocalDate joiningDate,
        BookingStatus bookingStatus,
        String remarks,
        LocalDateTime createdAt) {
}
