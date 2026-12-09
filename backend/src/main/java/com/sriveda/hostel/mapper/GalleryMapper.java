package com.sriveda.hostel.mapper;

import com.sriveda.hostel.dto.GalleryResponse;
import com.sriveda.hostel.entity.Gallery;
import org.springframework.stereotype.Component;

@Component
public class GalleryMapper {

    public GalleryResponse toResponse(Gallery g) {
        return new GalleryResponse(g.getId(), g.getTitle(), g.getImageUrl(), g.getUploadedAt());
    }
}
