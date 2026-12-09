package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.RoomRequest;
import com.sriveda.hostel.dto.RoomResponse;
import com.sriveda.hostel.dto.RoomTypeAvailabilityResponse;
import com.sriveda.hostel.entity.Room;
import com.sriveda.hostel.entity.enums.AvailabilityStatus;
import com.sriveda.hostel.exception.BadRequestException;
import com.sriveda.hostel.exception.DuplicateResourceException;
import com.sriveda.hostel.exception.ResourceNotFoundException;
import com.sriveda.hostel.mapper.RoomMapper;
import com.sriveda.hostel.repository.BookingRepository;
import com.sriveda.hostel.repository.RoomRepository;
import com.sriveda.hostel.service.FileStorageService;
import com.sriveda.hostel.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements RoomService {

    private static final int MIN_SHARING = 2;
    private static final int MAX_SHARING = 6;

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final RoomMapper roomMapper;
    private final FileStorageService fileStorage;

    @Override
    @Transactional(readOnly = true)
    public List<RoomResponse> getRooms(Integer sharing, AvailabilityStatus status) {
        List<Room> rooms;
        if (sharing == null) {
            rooms = roomRepository.findAll(Sort.by("sharingCapacity", "roomNumber"));
        } else {
            validateSharing(sharing);
            rooms = roomRepository.findBySharingCapacityOrderByRoomNumberAsc(sharing);
        }
        return rooms.stream()
                .filter(r -> status == null || r.getAvailabilityStatus() == status)
                .map(roomMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public RoomResponse getRoom(Long id) {
        return roomMapper.toResponse(find(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<RoomTypeAvailabilityResponse> getAvailability(Integer sharing) {
        if (sharing != null) validateSharing(sharing);
        Map<Integer, List<Room>> byType = roomRepository.findAll().stream()
                .collect(Collectors.groupingBy(Room::getSharingCapacity));

        List<RoomTypeAvailabilityResponse> result = new ArrayList<>();
        for (int cap = MIN_SHARING; cap <= MAX_SHARING; cap++) {
            if (sharing != null && sharing != cap) continue;
            List<Room> rooms = byType.getOrDefault(cap, List.of());
            long total = rooms.stream().mapToLong(Room::getTotalBeds).sum();
            long occupied = rooms.stream().mapToLong(Room::getOccupiedBeds).sum();
            long available = total - occupied;
            BigDecimal min = rooms.stream().map(Room::getMonthlyRent).min(Comparator.naturalOrder()).orElse(null);
            BigDecimal max = rooms.stream().map(Room::getMonthlyRent).max(Comparator.naturalOrder()).orElse(null);
            result.add(new RoomTypeAvailabilityResponse(cap, cap + " Sharing", rooms.size(), total, occupied,
                    available, min, max, AvailabilityStatus.of((int) total, (int) available)));
        }
        return result;
    }

    @Override
    @Transactional
    public RoomResponse createRoom(RoomRequest request) {
        validate(request);
        if (roomRepository.existsByRoomNumberIgnoreCase(request.roomNumber().trim())) {
            throw new DuplicateResourceException("Room number " + request.roomNumber().trim() + " already exists");
        }
        return roomMapper.toResponse(roomRepository.save(roomMapper.toEntity(request)));
    }

    @Override
    @Transactional
    public RoomResponse updateRoom(Long id, RoomRequest request) {
        validate(request);
        Room room = roomRepository.findByIdForUpdate(id).orElseThrow(() -> new ResourceNotFoundException("Room", id));
        if (roomRepository.existsByRoomNumberIgnoreCaseAndIdNot(request.roomNumber().trim(), id)) {
            throw new DuplicateResourceException("Room number " + request.roomNumber().trim() + " already exists");
        }
        String existingImage = room.getImageUrl();
        roomMapper.apply(request, room);
        // an edit without an image URL keeps the uploaded image
        if (request.imageUrl() == null || request.imageUrl().isBlank()) {
            room.setImageUrl(existingImage);
        }
        return roomMapper.toResponse(roomRepository.save(room));
    }

    @Override
    @Transactional
    public void deleteRoom(Long id) {
        Room room = find(id);
        if (bookingRepository.existsByAllocatedRoom_Id(id)) {
            throw new BadRequestException("Room has booking records and cannot be deleted");
        }
        roomRepository.delete(room);
        fileStorage.delete(room.getImageUrl());
    }

    @Override
    @Transactional
    public RoomResponse updateImage(Long id, MultipartFile file) {
        Room room = find(id);
        String newUrl = fileStorage.storeImage(file);
        String oldUrl = room.getImageUrl();
        room.setImageUrl(newUrl);
        Room saved = roomRepository.save(room);
        fileStorage.delete(oldUrl);
        return roomMapper.toResponse(saved);
    }

    private Room find(Long id) {
        return roomRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Room", id));
    }

    private void validateSharing(int sharing) {
        if (sharing < MIN_SHARING || sharing > MAX_SHARING) {
            throw new BadRequestException("Sharing capacity must be between 2 and 6");
        }
    }

    private void validate(RoomRequest r) {
        int occupied = r.occupiedBeds() == null ? 0 : r.occupiedBeds();
        if (r.totalBeds() > r.sharingCapacity()) {
            throw new BadRequestException("Total beds cannot exceed the sharing capacity (" + r.sharingCapacity() + ")");
        }
        if (occupied > r.totalBeds()) {
            throw new BadRequestException("Occupied beds cannot exceed total beds");
        }
    }
}
