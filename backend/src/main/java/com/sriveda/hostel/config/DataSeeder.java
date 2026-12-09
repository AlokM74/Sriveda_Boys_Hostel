package com.sriveda.hostel.config;

import com.sriveda.hostel.entity.*;
import com.sriveda.hostel.entity.enums.BookingStatus;
import com.sriveda.hostel.repository.*;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/** Inserts demo data into empty tables on startup. Disable with app.seed.enabled=false. */
@Component
@RequiredArgsConstructor
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);
    private static final String BASE_AMENITIES = "Cot & Mattress,Study Table,Wardrobe,Fan,Wi-Fi";

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final FacilityRepository facilityRepository;
    private final HostelInformationRepository hostelRepository;

    @Override
    @Transactional
    public void run(String... args) {
        seedHostelInfo();
        seedFacilities();
        List<Room> rooms = seedRooms();
        seedBookings(rooms);
    }

    private void seedHostelInfo() {
        if (hostelRepository.count() > 0) return;
        HostelInformation h = new HostelInformation();
        h.setHostelName("Sriveda Boys Hostel");
        h.setContactNumber("+91 90000 00000");                       // TODO: update in Admin > Hostel Settings
        h.setAddress("Update this address in Admin > Hostel Settings");
        h.setMonthlyRentInfo("2 Sharing from Rs. 9,000 | 3 Sharing from Rs. 7,500 | 4 Sharing from Rs. 6,500 | "
                + "5 Sharing from Rs. 5,500 | 6 Sharing from Rs. 4,800 (sample rates)");
        h.setDescription("Sriveda Boys Hostel offers safe, clean and comfortable accommodation for students and "
                + "working professionals, with a choice of 2 to 6 sharing rooms, nutritious food and 24x7 support.");
        h.setGoogleMapsUrl("https://maps.app.goo.gl/C7yoL2rQGXKbhLXL8?g_st=ac");
        hostelRepository.save(h);
    }

    private void seedFacilities() {
        if (facilityRepository.count() > 0) return;
        String[][] data = {
                {"High-Speed Wi-Fi", "Unlimited internet in all rooms and common areas", "FaWifi"},
                {"Nutritious Meals", "Hygienic breakfast, lunch and dinner every day", "FaUtensils"},
                {"Power Backup", "24x7 electricity with generator/inverter backup", "FaBolt"},
                {"CCTV Security", "Round-the-clock surveillance and secure entry", "FaVideo"},
                {"Laundry Service", "Washing machines and drying area for residents", "FaTshirt"},
                {"Hot Water", "Hot water available for bathing", "FaShower"},
                {"RO Drinking Water", "Purified drinking water on every floor", "FaTint"},
                {"Housekeeping", "Daily cleaning of rooms and common areas", "FaBroom"},
                {"Study Area", "Quiet reading space for students", "FaBookReader"},
                {"Parking", "Bike parking inside the premises", "FaMotorcycle"}
        };
        for (String[] d : data) {
            Facility f = new Facility();
            f.setName(d[0]);
            f.setDescription(d[1]);
            f.setIcon(d[2]);
            facilityRepository.save(f);
        }
    }

    private List<Room> seedRooms() {
        if (roomRepository.count() > 0) return roomRepository.findAll();
        return roomRepository.saveAll(List.of(
                room("101", 2, 1, 9000, BASE_AMENITIES + ",AC,Attached Bathroom", "Premium AC twin-sharing room"),
                room("102", 2, 2, 9000, BASE_AMENITIES + ",AC,Attached Bathroom", "Premium AC twin-sharing room"),
                room("201", 3, 1, 7500, BASE_AMENITIES + ",Attached Bathroom", "Spacious 3-sharing room with attached bath"),
                room("202", 3, 3, 7500, BASE_AMENITIES + ",Attached Bathroom", "Spacious 3-sharing room with attached bath"),
                room("203", 4, 2, 6500, BASE_AMENITIES + ",Common Bathroom", "Well-ventilated 4-sharing room"),
                room("204", 4, 0, 6500, BASE_AMENITIES + ",Common Bathroom", "Well-ventilated 4-sharing room"),
                room("301", 5, 4, 5500, BASE_AMENITIES + ",Common Bathroom", "Economy 5-sharing room"),
                room("302", 5, 2, 5500, BASE_AMENITIES + ",Common Bathroom", "Economy 5-sharing room"),
                room("401", 6, 3, 4800, BASE_AMENITIES + ",Common Bathroom", "Budget-friendly 6-sharing dormitory"),
                room("402", 6, 5, 4800, BASE_AMENITIES + ",Common Bathroom", "Budget-friendly 6-sharing dormitory")));
    }

    private Room room(String number, int capacity, int occupied, int rent, String amenities, String description) {
        Room r = new Room();
        r.setRoomNumber(number);
        r.setSharingCapacity(capacity);
        r.setTotalBeds(capacity);
        r.setOccupiedBeds(occupied);
        r.setMonthlyRent(BigDecimal.valueOf(rent));
        r.setAmenities(amenities);
        r.setDescription(description);
        return r;
    }

    private void seedBookings(List<Room> rooms) {
        if (bookingRepository.count() > 0) return;
        Room room402 = rooms.stream().filter(r -> r.getRoomNumber().equals("402")).findFirst().orElse(null);
        LocalDate today = LocalDate.now();

        bookingRepository.save(booking("SBH-DEMO-PEND01", "Ravi Kumar", "9876543210", "ravi@example.com",
                3, 1, today.plusDays(7), "Looking for a ground-floor room.", BookingStatus.PENDING, null, null));
        bookingRepository.save(booking("SBH-DEMO-ACPT01", "Arjun Reddy", "9123456780", null,
                2, 1, today.plusDays(10), null, BookingStatus.ACCEPTED, "Please visit to complete formalities.", null));
        bookingRepository.save(booking("SBH-DEMO-REJT01", "Kiran Teja", "9988776655", null,
                4, 2, today.plusDays(3), "Two friends joining together.", BookingStatus.REJECTED,
                "No vacancy for the requested dates.", null));
        bookingRepository.save(booking("SBH-DEMO-CONF01", "Suresh Babu", "9012345678", "suresh@example.com",
                6, 1, today.minusDays(5), null, BookingStatus.CONFIRMED, "Allotted room 402.", room402));
        log.info("Sample data loaded. Demo track: SBH-DEMO-PEND01 / 9876543210");
    }

    private Booking booking(String ref, String name, String mobile, String email, int sharing, int beds,
                            LocalDate joining, String message, BookingStatus status, String remarks, Room room) {
        Booking b = new Booking();
        b.setReferenceNumber(ref);
        b.setCustomerName(name);
        b.setMobileNumber(mobile);
        b.setEmail(email);
        b.setSharingType(sharing);
        b.setBedsRequired(beds);
        b.setJoiningDate(joining);
        b.setMessage(message);
        b.setBookingStatus(status);
        b.setAdminRemarks(remarks);
        b.setAllocatedRoom(room);
        return b;
    }
}
