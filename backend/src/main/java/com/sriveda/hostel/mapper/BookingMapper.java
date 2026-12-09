package com.sriveda.hostel.mapper;

import com.sriveda.hostel.dto.BookingEnquiryRequest;
import com.sriveda.hostel.dto.BookingResponse;
import com.sriveda.hostel.dto.TrackResponse;
import com.sriveda.hostel.entity.Booking;
import org.springframework.stereotype.Component;

@Component
public class BookingMapper {

    public Booking toEntity(BookingEnquiryRequest req, String referenceNumber) {
        Booking b = new Booking();
        b.setReferenceNumber(referenceNumber);
        b.setCustomerName(req.customerName().trim());
        b.setMobileNumber(req.mobileNumber());
        b.setEmail(req.email() == null || req.email().isBlank() ? null : req.email().trim());
        b.setSharingType(req.sharingType());
        b.setBedsRequired(req.bedsRequired());
        b.setJoiningDate(req.joiningDate());
        b.setMessage(req.message());
        return b;
    }

    public BookingResponse toResponse(Booking b) {
        return new BookingResponse(
                b.getId(), b.getReferenceNumber(), b.getCustomerName(), b.getMobileNumber(), b.getEmail(),
                b.getSharingType(), b.getBedsRequired(), b.getJoiningDate(), b.getMessage(), b.getBookingStatus(),
                b.getAllocatedRoom() == null ? null : b.getAllocatedRoom().getId(),
                b.getAllocatedRoom() == null ? null : b.getAllocatedRoom().getRoomNumber(),
                b.getAdminRemarks(), b.getCreatedAt(), b.getUpdatedAt());
    }

    public TrackResponse toTrackResponse(Booking b) {
        return new TrackResponse(b.getReferenceNumber(), b.getCustomerName(), b.getSharingType(),
                b.getBedsRequired(), b.getJoiningDate(), b.getBookingStatus(), b.getAdminRemarks(), b.getCreatedAt());
    }
}
