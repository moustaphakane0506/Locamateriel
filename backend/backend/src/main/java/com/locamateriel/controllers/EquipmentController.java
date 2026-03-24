package com.locamateriel.controllers;

import com.locamateriel.entities.Equipment;
import com.locamateriel.services.EquipmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipments")
@CrossOrigin("*")
public class EquipmentController {

    private final EquipmentService service;

    public EquipmentController(EquipmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Equipment> getAll(@RequestParam(required = false) String categorie) {
        if (categorie != null) {
            return service.getByCategorie(categorie);
        }
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Equipment getById(@PathVariable Long id) {
        return service.getById(id);
    }


}