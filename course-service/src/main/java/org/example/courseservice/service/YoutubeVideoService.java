package org.example.courseservice.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
@RequiredArgsConstructor
public class YoutubeVideoService {

    private final WebClient webClient;

    private static final String API_KEY = "AIzaSyAx6dV6ruvyVVV_f_ET7LVHYeLl2R600Sc";
    private static final String VIDEO_INFO_URL =
            "https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id={videoId}&key={apiKey}";

    public String getVideoInfo(String videoId) {
        return webClient.get()
                .uri(VIDEO_INFO_URL, videoId, API_KEY)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }
}