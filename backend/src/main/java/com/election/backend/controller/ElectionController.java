package com.election.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class ElectionController {

    @GetMapping("/election-stats")
    public Map<String, Object> getElectionStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("activePollingStations", 58);
        stats.put("reportedIssues", 12);
        stats.put("totalVoters", 154300);
        stats.put("votesCast", 84750);
        stats.put("turnoutPercentage", 55);
        stats.put("registeredVoters", 180000);
        stats.put("totalCandidates", 24);
        stats.put("electionDate", "2024-11-05");
        return stats;
    }

    @GetMapping("/live-updates")
    public List<Map<String, Object>> getLiveUpdates() {
        return Arrays.asList(
            createUpdate(1, "09:10 AM", "Polling stations are open and running smoothly.", "info"),
            createUpdate(2, "10:45 AM", "Turnout remains steady with strong participation.", "success"),
            createUpdate(3, "12:30 PM", "No major irregularities reported at this time.", "info"),
            createUpdate(4, "02:15 PM", "Technical issue resolved at Station 12.", "success"),
            createUpdate(5, "03:45 PM", "High voter turnout observed in urban areas.", "info")
        );
    }

    @GetMapping("/issue-categories")
    public List<String> getIssueCategories() {
        return Arrays.asList(
            "Voting Access", "Security", "Equipment", "Transparency",
            "Logistics", "Crowd Management", "Technical Issues"
        );
    }

    private Map<String, Object> createUpdate(int id, String time, String message, String type) {
        Map<String, Object> update = new HashMap<>();
        update.put("id", id);
        update.put("time", time);
        update.put("message", message);
        update.put("type", type);
        return update;
    }
}
