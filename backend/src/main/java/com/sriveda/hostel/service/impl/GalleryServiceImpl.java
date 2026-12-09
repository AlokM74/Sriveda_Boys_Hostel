package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.GalleryResponse;
import com.sriveda.hostel.entity.Gallery;
import com.sriveda.hostel.exception.BadRequestException;
import com.sriveda.hostel.exception.ResourceNotFoundException;
import com.sriveda.hostel.mapper.GalleryMapper;
import com.sriveda.hostel.repository.GalleryRepository;
import com.sriveda.hostel.service.FileStorageService;
import com.sriveda.hostel.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GalleryServiceImpl implements GalleryService {

    private final GalleryRepository galleryRepository;
    private final GalleryMapper galleryMapper;
    private final FileStorageService fileStorage;

    @Override
    @Transactional(readOnly = true)
    public List<GalleryResponse> getAll() {
        return galleryRepository.findAllByOrderByUploadedAtDesc().stream().map(galleryMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public GalleryResponse upload(MultipartFile file, String title) {
        if (title != null && title.length() > 150) {
            throw new BadRequestException("Title must be at most 150 characters");
        }
        Gallery gallery = new Gallery();
        gallery.setTitle(title == null || title.isBlank() ? null : title.trim());
        gallery.setImageUrl(fileStorage.storeImage(file));
        return galleryMapper.toResponse(galleryRepository.save(gallery));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Gallery gallery = galleryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery image", id));
        galleryRepository.delete(gallery);
        fileStorage.delete(gallery.getImageUrl());
    }
}
