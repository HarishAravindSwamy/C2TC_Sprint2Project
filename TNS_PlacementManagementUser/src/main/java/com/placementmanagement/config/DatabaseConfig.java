package com.placementmanagement.config;

import javax.sql.DataSource;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

@Configuration
public class DatabaseConfig {

    @Bean
    public DataSource dataSource() {
        DriverManagerDataSource ds = new DriverManagerDataSource();

        // ✅ PostgreSQL Driver
        ds.setDriverClassName("org.postgresql.Driver");

        // ✅ PostgreSQL URL
        ds.setUrl("jdbc:postgresql://localhost:5432/placement");

        ds.setUsername("postgres");
        ds.setPassword("Iron man07@");

        return ds;
    }
}