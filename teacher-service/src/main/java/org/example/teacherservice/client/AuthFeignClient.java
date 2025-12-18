package org.example.teacherservice.client;

import org.example.teacherservice.dto.RegisterRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "authentication-service")
public interface AuthFeignClient {

    @PostMapping("/auth/register")
    void register(@RequestBody RegisterRequest request);
}
