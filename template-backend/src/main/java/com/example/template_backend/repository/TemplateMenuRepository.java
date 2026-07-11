package com.example.template_backend.repository;

import com.example.template_backend.model.TemplateMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TemplateMenuRepository extends JpaRepository<TemplateMenu, Long> {
}
