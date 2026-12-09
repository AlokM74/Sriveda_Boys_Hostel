package com.sriveda.hostel.entity.enums;

public enum AvailabilityStatus {
    AVAILABLE, LIMITED_AVAILABILITY, FULLY_OCCUPIED;

    /** No free beds = fully occupied; 1 bed or 25% or fewer free = limited; otherwise available. */
    public static AvailabilityStatus of(int totalBeds, int availableBeds) {
        if (totalBeds <= 0 || availableBeds <= 0) return FULLY_OCCUPIED;
        if (availableBeds == 1 || availableBeds * 100 / totalBeds <= 25) return LIMITED_AVAILABILITY;
        return AVAILABLE;
    }
}
