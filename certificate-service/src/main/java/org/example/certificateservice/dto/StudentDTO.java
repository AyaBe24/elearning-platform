package org.example.certificateservice.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class StudentDTO {
    private Long id;

    @JsonProperty("fullName")
    private String name;

    private String email;
}
