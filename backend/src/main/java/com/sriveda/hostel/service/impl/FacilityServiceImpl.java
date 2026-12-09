package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.FacilityRequest;
import com.sriveda.hostel.dto.FacilityResponse;
import com.sriveda.hostel.entity.Facility;
import com.sriveda.hostel.exception.ResourceNotFoundException;
import com.sriveda.hostel.mapper.FacilityMapper;
import com.sriveda.hostel.repository.FacilityRepository;
import com.sriveda.hostel.service.FacilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FacilityServiceImpl implements FacilityService {

    private final FacilityRepository facilityRepository;
    private final FacilityMapper facilityMapper;

    @Override
    @Transactional(readOnly = true)
    public List<FacilityResponse> getAll() {
        return facilityRepository.findAll(Sort.by("id")).stream().map(facilityMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public FacilityResponse create(FacilityRequest request) {
        Facility facility = new Facility();
        facilityMapper.apply(request, facility);
        return facilityMapper.toResponse(facilityRepository.save(facility));
    }

    @Override
    @Transactional
    public FacilityResponse update(Long id, FacilityRequest request) {
        Facility facility = find(id);
        facilityMapper.apply(request, facility);
        return facilityMapper.toResponse(facilityRepository.save(facility));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        facilityRepository.delete(find(id));
    }

    private Facility find(Long id) {
        return facilityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Facility", id));
    }
}
