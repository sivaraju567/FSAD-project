package com.election.backend.controller;

import com.election.backend.model.ForumThread;
import com.election.backend.repository.ForumThreadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class ForumController {

    @Autowired
    private ForumThreadRepository forumThreadRepository;

    @GetMapping("/forum-threads")
    public List<ForumThread> getForumThreads() {
        return forumThreadRepository.findAll();
    }

    @PostMapping("/forum-post")
    public Map<String, Object> createForumPost(@RequestBody Map<String, String> payload) {
        String title = payload.get("title");

        ForumThread newPost = new ForumThread();
        newPost.setAuthor("New User"); // Matches original backend logic
        newPost.setTitle(title);
        newPost.setReplies(0);
        newPost.setTime(java.time.LocalTime.now().toString());

        forumThreadRepository.save(newPost);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("post", newPost);
        return response;
    }
}
