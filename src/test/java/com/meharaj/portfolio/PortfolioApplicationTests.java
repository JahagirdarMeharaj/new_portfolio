package com.meharaj.portfolio;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PortfolioApplicationTests {
    @Autowired
    private MockMvc mockMvc;

    @Test
    void servesHomePageAtRoot() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("index.html"));

        mockMvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Meharaj Jahagirdar")));
    }

    @Test
    void servesEveryPortfolioPageDirectly() throws Exception {
        mockMvc.perform(get("/pages/about.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Java developer")));

        mockMvc.perform(get("/pages/projects.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Selected work")));

        mockMvc.perform(get("/pages/contact.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Contact")));
    }

    @Test
    void servesStylesScriptsAndImages() throws Exception {
        mockMvc.perform(get("/assets/css/global.css"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Manrope")));

        mockMvc.perform(get("/assets/js/main.js"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("portfolioProjects")));

        mockMvc.perform(get("/assets/images/mjlogo.webp"))
                .andExpect(status().isOk());
    }
}
