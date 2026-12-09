package com.sriveda.hostel.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Single-row table (id = 1) holding the hostel's editable details. */
@Entity
@Table(name = "hostel_information")
@Getter
@Setter
@NoArgsConstructor
public class HostelInformation {

    public static final Long SINGLETON_ID = 1L;

    @Id
    private Long id = SINGLETON_ID;

    @Column(nullable = false, length = 120)
    private String hostelName;

    @Column(nullable = false, length = 20)
    private String contactNumber;

    @Column(nullable = false, length = 500)
    private String address;

    @Column(length = 500)
    private String monthlyRentInfo;

    @Column(length = 2000)
    private String description;

    @Column(length = 1000)
    private String googleMapsUrl;
}
