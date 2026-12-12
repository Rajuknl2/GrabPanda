package com.example.grabpanda.security;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserDao userDao;

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        User user = userDao.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found: " + username
                        )
                );

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())

                .authorities(
                        user.getRoles()
                                .stream()
                                .map(role -> {
                                    String roleName = role.getRoleName();

                                    if (!roleName.startsWith("ROLE_")) {
                                        roleName = "ROLE_" + roleName;
                                    }

                                    return new SimpleGrantedAuthority(roleName);
                                })
                                .collect(Collectors.toSet())
                )

                .disabled(!user.isEnabled())
                .build();
    }
}