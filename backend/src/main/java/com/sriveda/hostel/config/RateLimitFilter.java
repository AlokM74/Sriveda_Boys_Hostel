package com.sriveda.hostel.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sriveda.hostel.dto.ApiResponse;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Simple in-memory, per-IP fixed-window rate limiter for /api/**.
 * Suitable for a single instance; use a gateway or Redis-backed limiter when scaling out.
 * Uses the socket address only - X-Forwarded-For is not trusted unless you add a reverse-proxy config.
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class RateLimitFilter extends OncePerRequestFilter {

    private record Rule(String name, int max, long windowMs) {
    }

    private static final class Window {
        long start;
        int count;

        Window(long start) {
            this.start = start;
        }
    }

    private static final Rule ENQUIRY = new Rule("enquiry", 10, 10 * 60_000L);
    private static final Rule TRACK = new Rule("track", 10, 60_000L);
    private static final Rule WRITE = new Rule("write", 60, 60_000L);
    private static final Rule READ = new Rule("read", 200, 60_000L);
    private static final long STALE_AFTER_MS = 10 * 60_000L;

    private final Map<String, Window> windows = new ConcurrentHashMap<>();
    private final ObjectMapper objectMapper;
    private final boolean enabled;
    private final List<String> allowedOrigins;

    public RateLimitFilter(ObjectMapper objectMapper,
                           @Value("${app.rate-limit.enabled:true}") boolean enabled,
                           @Value("${app.cors.allowed-origins}") String[] allowedOrigins) {
        this.objectMapper = objectMapper;
        this.enabled = enabled;
        this.allowedOrigins = Arrays.asList(allowedOrigins);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !enabled
                || "OPTIONS".equalsIgnoreCase(request.getMethod())
                || !request.getRequestURI().startsWith("/api/");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        Rule rule = ruleFor(request);
        long now = System.currentTimeMillis();
        String key = request.getRemoteAddr() + "|" + rule.name();

        if (windows.size() > 10_000) {
            windows.entrySet().removeIf(e -> now - e.getValue().start > STALE_AFTER_MS);
        }

        Window w = windows.computeIfAbsent(key, k -> new Window(now));
        boolean allowed;
        long retryAfterSeconds;
        synchronized (w) {
            if (now - w.start >= rule.windowMs()) {
                w.start = now;
                w.count = 0;
            }
            w.count++;
            allowed = w.count <= rule.max();
            retryAfterSeconds = Math.max(1, (w.start + rule.windowMs() - now) / 1000 + 1);
        }

        if (allowed) {
            chain.doFilter(request, response);
            return;
        }

        response.setStatus(429);
        response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
        String origin = request.getHeader("Origin");
        if (origin != null && allowedOrigins.contains(origin)) {   // so the browser can read the 429
            response.setHeader("Access-Control-Allow-Origin", origin);
            response.setHeader("Vary", "Origin");
        }
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        objectMapper.writeValue(response.getWriter(),
                ApiResponse.<Void>error("Too many requests. Please try again in " + retryAfterSeconds + " seconds.", null));
    }

    private Rule ruleFor(HttpServletRequest request) {
        String method = request.getMethod();
        String uri = request.getRequestURI();
        if ("POST".equals(method) && uri.equals("/api/bookings/enquiry")) return ENQUIRY;
        if ("GET".equals(method) && uri.equals("/api/bookings/track")) return TRACK;
        if ("GET".equals(method)) return READ;
        return WRITE;
    }
}
