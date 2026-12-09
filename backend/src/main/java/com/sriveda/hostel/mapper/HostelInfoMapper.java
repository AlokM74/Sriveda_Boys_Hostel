package com.sriveda.hostel.mapper;

import com.sriveda.hostel.dto.HostelInfoRequest;
import com.sriveda.hostel.dto.HostelInfoResponse;
import com.sriveda.hostel.entity.HostelInformation;
import org.springframework.stereotype.Component;

@Component
public class HostelInfoMapper {

    public HostelInfoResponse toResponse(HostelInformation h) {
        return new HostelInfoResponse(h.getHostelName(), h.getContactNumber(), h.getAddress(),
                h.getMonthlyRentInfo(), h.getDescription(), h.getGoogleMapsUrl());
    }

    public void apply(HostelInfoRequest req, HostelInformation h) {
        h.setHostelName(req.hostelName().trim());
        h.setContactNumber(req.contactNumber().trim());
        h.setAddress(req.address().trim());
        h.setMonthlyRentInfo(req.monthlyRentInfo());
        h.setDescription(req.description());
        h.setGoogleMapsUrl(req.googleMapsUrl());
    }
}
