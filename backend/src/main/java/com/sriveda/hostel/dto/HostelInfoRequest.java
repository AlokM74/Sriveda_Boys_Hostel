package com.sriveda.hostel.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record HostelInfoRequest(
        @NotBlank(message = "Hostel name is required") @Size(max = 120) String hostelName,
        @NotBlank(message = "Contact number is required")
        @Pattern(regexp = "^[+0-9][0-9 \\-]{7,18}$", message = "Enter a valid contact number")
        String contactNumber,
        @NotBlank(message = "Address is required") @Size(max = 500) String address,
        @Size(max = 500) String monthlyRentInfo,
        @Size(max = 2000) String description,
        @Size(max = 1000) String googleMapsUrl) {
}
