package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.*;
import com.sriveda.hostel.entity.Booking;
import com.sriveda.hostel.entity.Room;
import com.sriveda.hostel.entity.enums.BookingStatus;
import com.sriveda.hostel.exception.BadRequestException;
import com.sriveda.hostel.exception.ResourceNotFoundException;
import com.sriveda.hostel.mapper.BookingMapper;
import com.sriveda.hostel.repository.BookingRepository;
import com.sriveda.hostel.repository.RoomRepository;
import com.sriveda.hostel.service.BookingService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.sriveda.hostel.entity.enums.BookingStatus.*;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private static final String REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no look-alike characters
    private static final SecureRandom RANDOM = new SecureRandom();

    private static final Map<BookingStatus, Set<BookingStatus>> ALLOWED = Map.of(
            PENDING, Set.of(ACCEPTED, REJECTED, CANCELLED),
            ACCEPTED, Set.of(PENDING, CONFIRMED, REJECTED, CANCELLED),
            REJECTED, Set.of(PENDING, ACCEPTED),
            CONFIRMED, Set.of(CANCELLED),
            CANCELLED, Set.of());

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final BookingMapper bookingMapper;

    @Override
    @Transactional
    public BookingResponse createEnquiry(BookingEnquiryRequest request) {
        if (request.bedsRequired() > request.sharingType()) {
            throw new BadRequestException("Beds required cannot exceed the room sharing capacity");
        }
        Booking booking = bookingMapper.toEntity(request, generateReference());
        return bookingMapper.toResponse(bookingRepository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getBookings(BookingStatus status, String search) {
        Specification<Booking> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (status != null) {
                predicates.add(cb.equal(root.get("bookingStatus"), status));
            }
            if (search != null && !search.isBlank()) {
                String term = escapeLike(search.trim());
                String lower = "%" + term.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("customerName")), lower, '\\'),
                        cb.like(cb.lower(root.get("referenceNumber")), lower, '\\'),
                        cb.like(root.get("mobileNumber"), "%" + term + "%", '\\')));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return bookingRepository.findAll(spec, Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream().map(bookingMapper::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBooking(Long id) {
        return bookingMapper.toResponse(find(id));
    }

    @Override
    @Transactional
    public BookingResponse updateStatus(Long id, BookingStatusUpdateRequest request) {
        Booking booking = find(id);
        BookingStatus from = booking.getBookingStatus();
        BookingStatus to = request.status();

        if (from == to) {
            throw new BadRequestException("Booking is already " + to);
        }
        if (!ALLOWED.get(from).contains(to)) {
            throw new BadRequestException("Cannot change status from " + from + " to " + to);
        }

        if (to == CONFIRMED) {
            allocateBeds(booking, request.roomId());
        } else if (from == CONFIRMED) {
            releaseBeds(booking);
        }

        booking.setBookingStatus(to);
        if (request.adminRemarks() != null) {
            booking.setAdminRemarks(request.adminRemarks().isBlank() ? null : request.adminRemarks().trim());
        }
        return bookingMapper.toResponse(bookingRepository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public TrackResponse track(String referenceNumber, String mobileNumber) {
        return bookingRepository
                .findByReferenceNumberAndMobileNumber(referenceNumber.trim().toUpperCase(), mobileNumber.trim())
                .map(bookingMapper::toTrackResponse)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No enquiry found for the given reference number and mobile number"));
    }

    /** Locks the room row, verifies capacity and reserves the beds - all in the caller's transaction. */
    private void allocateBeds(Booking booking, Long roomId) {
        if (roomId == null) {
            throw new BadRequestException("Select a room to confirm this booking");
        }
        Room room = roomRepository.findByIdForUpdate(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Room", roomId));
        if (room.getAvailableBeds() < booking.getBedsRequired()) {
            throw new BadRequestException("Room " + room.getRoomNumber() + " has only "
                    + room.getAvailableBeds() + " bed(s) available, but " + booking.getBedsRequired() + " required");
        }
        room.setOccupiedBeds(room.getOccupiedBeds() + booking.getBedsRequired());
        roomRepository.save(room);
        booking.setAllocatedRoom(room);
    }

    private void releaseBeds(Booking booking) {
        if (booking.getAllocatedRoom() == null) return;
        Room room = roomRepository.findByIdForUpdate(booking.getAllocatedRoom().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Room", booking.getAllocatedRoom().getId()));
        room.setOccupiedBeds(Math.max(0, room.getOccupiedBeds() - booking.getBedsRequired()));
        roomRepository.save(room);
    }

    private Booking find(Long id) {
        return bookingRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Booking", id));
    }

    /** Format: SBH-yyyyMMdd-XXXXXX, guaranteed unique. */
    private String generateReference() {
        String date = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
        String ref;
        do {
            StringBuilder suffix = new StringBuilder(6);
            for (int i = 0; i < 6; i++) {
                suffix.append(REF_CHARS.charAt(RANDOM.nextInt(REF_CHARS.length())));
            }
            ref = "SBH-" + date + "-" + suffix;
        } while (bookingRepository.existsByReferenceNumber(ref));
        return ref;
    }

    private String escapeLike(String s) {
        return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
