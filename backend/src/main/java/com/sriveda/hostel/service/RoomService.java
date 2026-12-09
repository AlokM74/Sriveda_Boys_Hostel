package com.sriveda.hostel.service;

import com.sriveda.hostel.dto.RoomRequest;
import com.sriveda.hostel.dto.RoomResponse;
import com.sriveda.hostel.dto.RoomTypeAvailabilityResponse;
import com.sriveda.hostel.entity.enums.AvailabilityStatus;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface RoomService {
    List<RoomResponse> getRooms(Integer sharing, AvailabilityStatus status);

    RoomResponse getRoom(Long id);

    List<RoomTypeAvailabilityResponse> getAvailability(Integer sharing);

    RoomResponse createRoom(RoomRequest request);

    RoomResponse updateRoom(Long id, RoomRequest request);

    void deleteRoom(Long id);

    RoomResponse updateImage(Long id, MultipartFile file);
}
