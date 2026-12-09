package com.sriveda.hostel.service;

import com.sriveda.hostel.dto.*;
import com.sriveda.hostel.entity.enums.BookingStatus;

import java.util.List;

public interface BookingService {
    BookingResponse createEnquiry(BookingEnquiryRequest request);

    List<BookingResponse> getBookings(BookingStatus status, String search);

    BookingResponse getBooking(Long id);

    BookingResponse updateStatus(Long id, BookingStatusUpdateRequest request);

    TrackResponse track(String referenceNumber, String mobileNumber);
}
