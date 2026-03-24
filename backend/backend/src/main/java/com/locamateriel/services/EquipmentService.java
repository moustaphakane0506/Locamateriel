package com.locamateriel.services;

import com.locamateriel.entities.Equipment;
import com.locamateriel.repositories.EquipmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipmentService {

    private final EquipmentRepository repo;

    public EquipmentService(EquipmentRepository repo) {
        this.repo = repo;
    }

    public List<Equipment> getAll() {
        return repo.findAll();
    }

    public Equipment getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public List<Equipment> getByCategorie(String cat) {
        return repo.findByCategory(cat);
    }
}