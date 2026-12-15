package com.eventtracker.repository;

import com.eventtracker.entity.Registration;
import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    boolean existsByEventId(Long eventId);

    boolean existsByEventIdAndVisitorId(Long eventId, Long visitorId);

    @EntityGraph(attributePaths = {"event", "visitor"})
    List<Registration> findByVisitorIdOrderByRegisteredAtDescIdDesc(Long visitorId);

    @EntityGraph(attributePaths = "visitor")
    List<Registration> findByEventIdOrderByRegisteredAtAscIdAsc(Long eventId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Registration> findByEventIdAndTicketCode(Long eventId, UUID ticketCode);
}
