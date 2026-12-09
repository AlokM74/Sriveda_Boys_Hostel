package com.sriveda.hostel.service;

import com.sriveda.hostel.dto.HostelInfoRequest;
import com.sriveda.hostel.dto.HostelInfoResponse;

public interface HostelService {
    HostelInfoResponse getInfo();

    HostelInfoResponse updateInfo(HostelInfoRequest request);
}
