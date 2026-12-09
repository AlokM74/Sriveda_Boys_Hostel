package com.sriveda.hostel.controller;

import com.sriveda.hostel.dto.*;
import com.sriveda.hostel.entity.enums.BookingStatus;
import com.sriveda.hostel.service.BookingService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Public: POST /enquiry and GET /track. Admin: everything else. */
@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@Validated
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/enquiry")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BookingResponse> createEnquiry(@Valid @RequestBody BookingEnquiryRequest request) {
        return ApiResponse.ok("Enquiry submitted successfully", bookingService.createEnquiry(request));
    }

    @GetMapping("/track")
    public ApiResponse<TrackResponse> track(
            @RequestParam @NotBlank(message = "Reference number is required") String reference,
            @RequestParam @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter a valid 10-digit mobile number") String mobile) {
        return ApiResponse.ok(bookingService.track(reference, mobile));
    }

    @GetMapping
    public ApiResponse<List<BookingResponse>> getBookings(@RequestParam(required = false) BookingStatus status,
                                                          @RequestParam(required = false) String search) {
        return ApiResponse.ok(bookingService.getBookings(status, search));
    }

    @GetMapping("/{id}")
    public ApiResponse<BookingResponse> getBooking(@PathVariable Long id) {
        return ApiResponse.ok(bookingService.getBooking(id));
    }

    @PutMapping("/{id}/status")
    public ApiResponse<BookingResponse> updateStatus(@PathVariable Long id,
                                                     @Valid @RequestBody BookingStatusUpdateRequest request) {
        return ApiResponse.ok("Booking status updated", bookingService.updateStatus(id, request));
    }
}
