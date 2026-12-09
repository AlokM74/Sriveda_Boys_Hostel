package com.sriveda.hostel.mapper;

import com.sriveda.hostel.dto.FacilityRequest;
import com.sriveda.hostel.dto.FacilityResponse;
import com.sriveda.hostel.entity.Facility;
import org.springframework.stereotype.Component;

@Component
public class FacilityMapper {

    public FacilityResponse toResponse(Facility f) {
        return new FacilityResponse(f.getId(), f.getName(), f.getDescription(), f.getIcon());
    }

    public void apply(FacilityRequest req, Facility f) {
        f.setName(req.name().trim());
        f.setDescription(req.description());
        f.setIcon(req.icon());
    }
}
