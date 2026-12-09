package com.sriveda.hostel.repository;

import com.sriveda.hostel.entity.HostelInformation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HostelInformationRepository extends JpaRepository<HostelInformation, Long> {
}
