package com.sriveda.hostel.controller;

import com.sriveda.hostel.dto.ApiResponse;
import com.sriveda.hostel.dto.GalleryResponse;
import com.sriveda.hostel.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/** Public: GET. Admin: POST / DELETE. */
@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
public class GalleryController {

    private final GalleryService galleryService;

    @GetMapping
    public ApiResponse<List<GalleryResponse>> getAll() {
        return ApiResponse.ok(galleryService.getAll());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<GalleryResponse> upload(@RequestParam("file") MultipartFile file,
                                               @RequestParam(value = "title", required = false) String title) {
        return ApiResponse.ok("Image uploaded", galleryService.upload(file, title));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        galleryService.delete(id);
        return ApiResponse.<Void>ok("Image deleted", null);
    }
}
