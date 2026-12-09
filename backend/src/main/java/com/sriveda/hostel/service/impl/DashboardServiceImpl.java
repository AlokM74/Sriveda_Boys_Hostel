package com.sriveda.hostel.service.impl;

import com.sriveda.hostel.dto.DashboardResponse;
import com.sriveda.hostel.dto.DashboardResponse.MonthlyStat;
import com.sriveda.hostel.dto.DashboardResponse.OccupancyBySharing;
import com.sriveda.hostel.entity.Booking;
import com.sriveda.hostel.entity.Room;
import com.sriveda.hostel.entity.enums.BookingStatus;
import com.sriveda.hostel.repository.BookingRepository;
import com.sriveda.hostel.repository.RoomRepository;
import com.sriveda.hostel.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private static final int MONTHS = 6;

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getDashboard() {
        List<Room> rooms = roomRepository.findAll();
        long totalBeds = roomRepository.sumTotalBeds();
        long occupied = roomRepository.sumOccupiedBeds();

        return new DashboardResponse(
                rooms.size(), totalBeds, occupied, totalBeds - occupied, percent(occupied, totalBeds),
                bookingRepository.count(),
                bookingRepository.countByBookingStatus(BookingStatus.PENDING),
                bookingRepository.countByBookingStatus(BookingStatus.ACCEPTED),
                bookingRepository.countByBookingStatus(BookingStatus.REJECTED),
                bookingRepository.countByBookingStatus(BookingStatus.CONFIRMED),
                occupancyBySharing(rooms),
                monthlyOverview());
    }

    private List<OccupancyBySharing> occupancyBySharing(List<Room> rooms) {
        Map<Integer, List<Room>> byType = rooms.stream().collect(Collectors.groupingBy(Room::getSharingCapacity));
        List<OccupancyBySharing> list = new ArrayList<>();
        for (int cap = 2; cap <= 6; cap++) {
            List<Room> group = byType.getOrDefault(cap, List.of());
            long total = group.stream().mapToLong(Room::getTotalBeds).sum();
            long occ = group.stream().mapToLong(Room::getOccupiedBeds).sum();
            list.add(new OccupancyBySharing(cap, cap + " Sharing", total, occ, total - occ, percent(occ, total)));
        }
        return list;
    }

    private List<MonthlyStat> monthlyOverview() {
        YearMonth current = YearMonth.now();
        YearMonth start = current.minusMonths(MONTHS - 1);
        List<Booking> recent = bookingRepository.findByCreatedAtGreaterThanEqual(start.atDay(1).atStartOfDay());
        DateTimeFormatter label = DateTimeFormatter.ofPattern("MMM yyyy", Locale.ENGLISH);

        List<MonthlyStat> stats = new ArrayList<>();
        for (YearMonth m = start; !m.isAfter(current); m = m.plusMonths(1)) {
            final YearMonth month = m;
            List<Booking> inMonth = recent.stream()
                    .filter(b -> YearMonth.from(b.getCreatedAt()).equals(month)).toList();
            long confirmed = inMonth.stream().filter(b -> b.getBookingStatus() == BookingStatus.CONFIRMED).count();
            stats.add(new MonthlyStat(m.format(label), inMonth.size(), confirmed));
        }
        return stats;
    }

    private double percent(long part, long whole) {
        return whole == 0 ? 0.0 : Math.round(part * 1000.0 / whole) / 10.0;
    }
}
