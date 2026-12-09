package com.sriveda.hostel.dto;

import com.sriveda.hostel.entity.enums.BookingStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** roomId is required only when moving an enquiry to CONFIRMED. */
public record BookingStatusUpdateRequest(
        @NotNull(message = "Status is required") BookingStatus status,
        Long roomId,
        @Size(max = 500) String adminRemarks) {
}
