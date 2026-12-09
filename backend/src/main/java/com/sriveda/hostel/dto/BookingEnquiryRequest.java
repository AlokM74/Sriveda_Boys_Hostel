package com.sriveda.hostel.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record BookingEnquiryRequest(
        @NotBlank(message = "Customer name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String customerName,

        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter a valid 10-digit mobile number")
        String mobileNumber,

        @Email(message = "Enter a valid email address")
        @Size(max = 120)
        String email,

        @NotNull(message = "Preferred sharing type is required")
        @Min(value = 2, message = "Sharing type must be between 2 and 6")
        @Max(value = 6, message = "Sharing type must be between 2 and 6")
        Integer sharingType,

        @NotNull(message = "Number of beds required is mandatory")
        @Min(value = 1, message = "At least 1 bed is required")
        @Max(value = 6, message = "At most 6 beds can be requested")
        Integer bedsRequired,

        @NotNull(message = "Expected joining date is required")
        @FutureOrPresent(message = "Joining date cannot be in the past")
        LocalDate joiningDate,

        @Size(max = 1000, message = "Message must be at most 1000 characters")
        String message) {
}
