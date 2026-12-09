package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.HostelInfoRequest;
import com.sriveda.hostel.dto.HostelInfoResponse;
import com.sriveda.hostel.entity.HostelInformation;
import com.sriveda.hostel.exception.ResourceNotFoundException;
import com.sriveda.hostel.mapper.HostelInfoMapper;
import com.sriveda.hostel.repository.HostelInformationRepository;
import com.sriveda.hostel.service.HostelService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class HostelServiceImpl implements HostelService {

    private final HostelInformationRepository repository;
    private final HostelInfoMapper mapper;

    @Override
    @Transactional(readOnly = true)
    public HostelInfoResponse getInfo() {
        return mapper.toResponse(repository.findById(HostelInformation.SINGLETON_ID)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel information has not been configured yet")));
    }

    @Override
    @Transactional
    public HostelInfoResponse updateInfo(HostelInfoRequest request) {
        HostelInformation info = repository.findById(HostelInformation.SINGLETON_ID)
                .orElseGet(HostelInformation::new);
        mapper.apply(request, info);
        return mapper.toResponse(repository.save(info));
    }
}
