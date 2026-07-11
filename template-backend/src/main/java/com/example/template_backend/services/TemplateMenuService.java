package com.example.template_backend.services;

import com.example.template_backend.model.TemplateMenu;
import com.example.template_backend.repository.TemplateMenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TemplateMenuService {

    @Autowired
    private TemplateMenuRepository templateMenuRepository;

    public List<TemplateMenu> findAll(){
        return this.templateMenuRepository.findAll();
    }
}
