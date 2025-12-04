package io.catalyte.training.sportsproducts.config;

import io.catalyte.training.sportsproducts.auth.AuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class WebSecurityConfig extends WebSecurityConfigurerAdapter {

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Configures HTTP security with JWT authentication filter
     */
    @Override
    protected void configure(HttpSecurity security) throws Exception {
        security
                .cors()
                .and()
                .addFilterBefore(new AuthFilter(), UsernamePasswordAuthenticationFilter.class)
                .csrf().disable()
                .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                .and()
                .authorizeRequests()
                .antMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                .antMatchers(HttpMethod.POST, "/login", "/login/google", "/users").permitAll()
                .antMatchers(HttpMethod.GET, "/products/**", "/users/**").permitAll()
                .antMatchers(HttpMethod.PUT, "/users/**").authenticated()
                .antMatchers("/purchases/**").authenticated()
                .anyRequest().authenticated();
    }

}
