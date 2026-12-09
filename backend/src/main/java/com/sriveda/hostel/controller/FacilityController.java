package com.sriveda.hostel.controller;

import com.sriveda.hostel.dto.ApiResponse;
import com.sriveda.hostel.dto.FacilityRequest;
import com.sriveda.hostel.dto.FacilityResponse;
import com.sriveda.hostel.service.FacilityService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Public: GET. Admin: POST / PUT / DELETE. */
@RestController
@RequestMapping("/api/facilities")
@RequiredArgsConstructor
public class FacilityController {

    private final FacilityService facilityService;

    @GetMapping
    public ApiResponse<List<FacilityResponse>> getAll() {
        return ApiResponse.ok(facilityService.getAll());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<FacilityResponse> create(@Valid @RequestBody FacilityRequest request) {
        return ApiResponse.ok("Facility added", facilityService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<FacilityResponse> update(@PathVariable Long id, @Valid @RequestBody FacilityRequest request) {
        return ApiResponse.ok("Facility updated", facilityService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        facilityService.delete(id);
        return ApiResponse.<Void>ok("Facility deleted", null);
    }
}
