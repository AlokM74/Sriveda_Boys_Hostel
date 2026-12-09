package com.sriveda.hostel.service;

import com.sriveda.hostel.dto.GalleryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface GalleryService {
    List<GalleryResponse> getAll();

    GalleryResponse upload(MultipartFile file, String title);

    void delete(Long id);
}
