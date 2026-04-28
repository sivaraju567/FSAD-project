package com.election.backend.controller;

import com.election.backend.model.Issue;
import com.election.backend.repository.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    @GetMapping("/recent-issues")
    public List<Issue> getRecentIssues() {
        return issueRepository.findAll();
    }

    @PostMapping("/report-issue")
    public Map<String, Object> reportIssue(@RequestBody Map<String, String> payload) {
        String title = payload.get("title");
        String category = payload.get("category");
        String details = payload.get("details"); // Note: matching node.js structure

        Issue newIssue = new Issue();
        newIssue.setTitle(title);
        newIssue.setCategory(category);
        newIssue.setDescription(details);
        newIssue.setStatus("Pending review");
        newIssue.setTime(java.time.LocalDateTime.now().toString());

        issueRepository.save(newIssue);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("issue", newIssue);
        return response;
    }
}
