package com.sriveda.hostel.controller;

import com.sriveda.hostel.dto.*;
import com.sriveda.hostel.entity.enums.AvailabilityStatus;
import com.sriveda.hostel.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/** Public: GET endpoints. Admin: POST / PUT / DELETE. */
@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;

    @GetMapping
    public ApiResponse<List<RoomResponse>> getRooms(@RequestParam(required = false) Integer sharing,
                                                    @RequestParam(required = false) AvailabilityStatus status) {
        return ApiResponse.ok(roomService.getRooms(sharing, status));
    }

    @GetMapping("/availability")
    public ApiResponse<List<RoomTypeAvailabilityResponse>> availability(@RequestParam(required = false) Integer sharing) {
        return ApiResponse.ok(roomService.getAvailability(sharing));
    }

    @GetMapping("/{id}")
    public ApiResponse<RoomResponse> getRoom(@PathVariable Long id) {
        return ApiResponse.ok(roomService.getRoom(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RoomResponse> create(@Valid @RequestBody RoomRequest request) {
        return ApiResponse.ok("Room created", roomService.createRoom(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<RoomResponse> update(@PathVariable Long id, @Valid @RequestBody RoomRequest request) {
        return ApiResponse.ok("Room updated", roomService.updateRoom(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ApiResponse.<Void>ok("Room deleted", null);
    }

    @PostMapping(value = "/{id}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<RoomResponse> uploadImage(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        return ApiResponse.ok("Room image updated", roomService.updateImage(id, file));
    }
}
