package com.election.backend.controller;

import com.election.backend.model.Voter;
import com.election.backend.repository.VoterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class VoterController {

    @Autowired
    private VoterRepository voterRepository;

    @GetMapping("/enrolled-voters")
    public List<Voter> getEnrolledVoters() {
        return voterRepository.findAll();
    }

    @PostMapping("/enroll-voter")
    public Map<String, Object> enrollVoter(@RequestBody Map<String, String> payload) {
        String name = payload.get("name");
        String idNumber = payload.get("idNumber");
        String district = payload.get("district");

        Voter newVoter = new Voter();
        newVoter.setName(name);
        newVoter.setIdNumber(idNumber);
        newVoter.setDistrict(district);
        newVoter.setEnrolledAt(java.time.LocalDateTime.now().toString());

        voterRepository.save(newVoter);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("voter", newVoter);
        return response;
    }
}
