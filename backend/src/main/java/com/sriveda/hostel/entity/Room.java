package com.sriveda.hostel.entity;

import com.sriveda.hostel.entity.enums.AvailabilityStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "rooms", indexes = @Index(name = "idx_room_capacity", columnList = "sharingCapacity"))
@Getter
@Setter
@NoArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String roomNumber;

    /** 2, 3, 4, 5 or 6 sharing. */
    @Column(nullable = false)
    private Integer sharingCapacity;

    @Column(nullable = false)
    private Integer totalBeds;

    @Column(nullable = false)
    private Integer occupiedBeds = 0;

    /** Derived: totalBeds - occupiedBeds. Recalculated automatically before every save. */
    @Column(nullable = false)
    private Integer availableBeds;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal monthlyRent;

    @Column(length = 1000)
    private String description;

    /** Comma-separated list, e.g. "AC,Attached Bathroom,Wardrobe". */
    @Column(length = 500)
    private String amenities;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AvailabilityStatus availabilityStatus;

    @Column(length = 500)
    private String imageUrl;

    /** Optimistic locking: protects against concurrent bed updates (overbooking). */
    @Version
    private Long version;

    @PrePersist
    @PreUpdate
    public void recalculate() {
        if (occupiedBeds == null) occupiedBeds = 0;
        if (occupiedBeds < 0 || occupiedBeds > totalBeds) {
            throw new IllegalStateException("Occupied beds must be between 0 and total beds");
        }
        this.availableBeds = totalBeds - occupiedBeds;
        this.availabilityStatus = AvailabilityStatus.of(totalBeds, availableBeds);
    }
}
