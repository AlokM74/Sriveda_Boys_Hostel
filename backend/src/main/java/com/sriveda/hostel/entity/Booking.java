package com.sriveda.hostel.entity;

import com.sriveda.hostel.entity.enums.BookingStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings", indexes = {
        @Index(name = "idx_booking_status", columnList = "bookingStatus"),
        @Index(name = "idx_booking_mobile", columnList = "mobileNumber")
})
@Getter
@Setter
@NoArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String referenceNumber;

    @Column(nullable = false, length = 100)
    private String customerName;

    @Column(nullable = false, length = 15)
    private String mobileNumber;

    @Column(length = 120)
    private String email;

    /** Preferred room-sharing type (2-6). */
    @Column(nullable = false)
    private Integer sharingType;

    @Column(nullable = false)
    private Integer bedsRequired;

    @Column(nullable = false)
    private LocalDate joiningDate;

    @Column(length = 1000)
    private String message;

    /** Room allocated when the enquiry is converted to a confirmed booking. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id")
    private Room allocatedRoom;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private BookingStatus bookingStatus = BookingStatus.PENDING;

    @Column(length = 500)
    private String adminRemarks;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
