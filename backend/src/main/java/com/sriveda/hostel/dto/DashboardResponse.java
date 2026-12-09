package com.sriveda.hostel.dto;

import java.util.List;

public record DashboardResponse(
        long totalRooms,
        long totalBeds,
        long occupiedBeds,
        long availableBeds,
        double occupancyPercentage,
        long totalEnquiries,
        long pendingEnquiries,
        long acceptedEnquiries,
        long rejectedEnquiries,
        long confirmedBookings,
        List<OccupancyBySharing> occupancyBySharing,
        List<MonthlyStat> monthlyOverview) {

    public record OccupancyBySharing(Integer sharingCapacity, String label, long totalBeds,
                                     long occupiedBeds, long availableBeds, double occupancyPercentage) {
    }

    public record MonthlyStat(String month, long enquiries, long confirmed) {
    }
}
