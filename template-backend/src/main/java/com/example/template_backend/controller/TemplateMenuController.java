package com.example.template_backend.controller;

import com.example.template_backend.model.TemplateMenu;
import com.example.template_backend.services.TemplateMenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/template-menu")
public class TemplateMenuController {

    @Autowired
    private TemplateMenuService templateMenuService;

    @GetMapping("/findAll")
    public ResponseEntity<List<TemplateMenu>> getAllTemplateMenu(){
        List<TemplateMenu> templateMenuList = this.templateMenuService.findAll();
        return ResponseEntity.ok(templateMenuList);
    }

}
