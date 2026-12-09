package com.sriveda.hostel.repository;

import com.sriveda.hostel.entity.Gallery;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GalleryRepository extends JpaRepository<Gallery, Long> {

    List<Gallery> findAllByOrderByUploadedAtDesc();
}
