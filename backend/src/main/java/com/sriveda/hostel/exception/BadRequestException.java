package com.sriveda.hostel.exception;

/** Business-rule violation (e.g. overbooking, invalid status change). */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
