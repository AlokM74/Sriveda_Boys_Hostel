package com.sriveda.hostel.dto;

import java.time.LocalDateTime;

public record GalleryResponse(Long id, String title, String imageUrl, LocalDateTime uploadedAt) {
}
