package com.sriveda.hostel.service;

import com.sriveda.hostel.dto.FacilityRequest;
import com.sriveda.hostel.dto.FacilityResponse;

import java.util.List;

public interface FacilityService {
    List<FacilityResponse> getAll();

    FacilityResponse create(FacilityRequest request);

    FacilityResponse update(Long id, FacilityRequest request);

    void delete(Long id);
}
