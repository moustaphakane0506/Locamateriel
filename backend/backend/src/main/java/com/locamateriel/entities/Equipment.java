package com.locamateriel.entities;

import jakarta.persistence.*;

@Entity
public class Equipment {

    @Id
    @GeneratedValue
    private Long id;

    private String nom;
    private String category;
    private Double prixJournalier;
    private Boolean disponible;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getPrixJournalier() {
        return prixJournalier;
    }

    public void setPrixJournalier(Double prixJournalier) {
        this.prixJournalier = prixJournalier;
    }

    public Boolean getDisponible() {
        return disponible;
    }

    public void setDisponible(Boolean disponible) {
        this.disponible = disponible;
    }
}
