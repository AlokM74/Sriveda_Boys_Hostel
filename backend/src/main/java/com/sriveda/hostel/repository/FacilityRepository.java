package com.sriveda.hostel.repository;

import com.sriveda.hostel.entity.Facility;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FacilityRepository extends JpaRepository<Facility, Long> {
}
