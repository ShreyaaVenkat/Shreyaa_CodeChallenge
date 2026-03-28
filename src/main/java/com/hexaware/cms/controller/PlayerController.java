package com.hexaware.cms.controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.hexaware.cms.dto.PlayerDTO;
import com.hexaware.cms.service.PlayerService;

import jakarta.validation.Valid;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/players")
public class PlayerController {

    @Autowired
    PlayerService service;

    @GetMapping
    public List<PlayerDTO> getAllPlayers(){
        return service.getAllPlayers();
    }

    @GetMapping("/{id}")
    public PlayerDTO getPlayerById(@PathVariable Long id){
        return service.getPlayerById(id);
    }

    @PostMapping
    public PlayerDTO addPlayer(@Valid @RequestBody PlayerDTO dto){
        return service.addPlayer(dto);
    }

    @PutMapping("/{id}")
    public PlayerDTO updatePlayer(@PathVariable Long id,@Valid @RequestBody PlayerDTO dto){
        return service.updatePlayer(id, dto);
    }

    @DeleteMapping("/{id}")
    public String deletePlayer(@PathVariable Long id){
        service.deletePlayer(id);
        return "Player deleted successfully";
    }

}