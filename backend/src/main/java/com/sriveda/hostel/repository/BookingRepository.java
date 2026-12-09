package com.sriveda.hostel.repository;

import com.sriveda.hostel.entity.Booking;
import com.sriveda.hostel.entity.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long>, JpaSpecificationExecutor<Booking> {

    boolean existsByReferenceNumber(String referenceNumber);

    boolean existsByAllocatedRoom_Id(Long roomId);

    Optional<Booking> findByReferenceNumberAndMobileNumber(String referenceNumber, String mobileNumber);

    List<Booking> findByCreatedAtGreaterThanEqual(LocalDateTime from);

    long countByBookingStatus(BookingStatus status);
}
