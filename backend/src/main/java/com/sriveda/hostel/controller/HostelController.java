package com.sriveda.hostel.controller;

import com.sriveda.hostel.dto.ApiResponse;
import com.sriveda.hostel.dto.HostelInfoRequest;
import com.sriveda.hostel.dto.HostelInfoResponse;
import com.sriveda.hostel.service.HostelService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/** Public: GET. Admin: PUT. */
@RestController
@RequestMapping("/api/hostel")
@RequiredArgsConstructor
public class HostelController {

    private final HostelService hostelService;

    @GetMapping
    public ApiResponse<HostelInfoResponse> getInfo() {
        return ApiResponse.ok(hostelService.getInfo());
    }

    @PutMapping
    public ApiResponse<HostelInfoResponse> update(@Valid @RequestBody HostelInfoRequest request) {
        return ApiResponse.ok("Hostel information updated", hostelService.updateInfo(request));
    }
}
