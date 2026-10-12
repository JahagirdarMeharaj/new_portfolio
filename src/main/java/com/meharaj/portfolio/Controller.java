package com.meharaj.portfolio;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController 
public class Controller {
    
  @GetMapping({"/", "/Home"})
    public String home() {
        return "forward:/index.html";
    }
    
}
