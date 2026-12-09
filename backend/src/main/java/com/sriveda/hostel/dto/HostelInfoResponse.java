package com.sriveda.hostel.dto;

public record HostelInfoResponse(
        String hostelName,
        String contactNumber,
        String address,
        String monthlyRentInfo,
        String description,
        String googleMapsUrl) {
}
