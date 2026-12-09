package com.sriveda.hostel.mapper;

import com.sriveda.hostel.dto.RoomRequest;
import com.sriveda.hostel.dto.RoomResponse;
import com.sriveda.hostel.entity.Room;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class RoomMapper {

    public RoomResponse toResponse(Room r) {
        return new RoomResponse(
                r.getId(), r.getRoomNumber(), r.getSharingCapacity(), r.getSharingCapacity() + " Sharing",
                r.getTotalBeds(), r.getOccupiedBeds(), r.getAvailableBeds(), r.getMonthlyRent(),
                r.getDescription(), splitAmenities(r.getAmenities()), r.getAvailabilityStatus(), r.getImageUrl());
    }

    public Room toEntity(RoomRequest req) {
        Room room = new Room();
        apply(req, room);
        return room;
    }

    /** Copies request values onto an entity; status and availableBeds are derived by the entity. */
    public void apply(RoomRequest req, Room room) {
        room.setRoomNumber(req.roomNumber().trim());
        room.setSharingCapacity(req.sharingCapacity());
        room.setTotalBeds(req.totalBeds());
        room.setOccupiedBeds(req.occupiedBeds() == null ? 0 : req.occupiedBeds());
        room.setMonthlyRent(req.monthlyRent());
        room.setDescription(req.description());
        room.setAmenities(req.amenities());
        room.setImageUrl(req.imageUrl());
    }

    private List<String> splitAmenities(String amenities) {
        if (amenities == null || amenities.isBlank()) return List.of();
        return Arrays.stream(amenities.split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList();
    }
}
