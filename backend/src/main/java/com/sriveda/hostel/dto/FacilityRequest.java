package com.sriveda.hostel.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FacilityRequest(
        @NotBlank(message = "Facility name is required") @Size(max = 100) String name,
        @Size(max = 500) String description,
        @Size(max = 50) String icon) {
}
