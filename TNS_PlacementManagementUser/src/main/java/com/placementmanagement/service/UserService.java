package com.placementmanagement.service;

import java.util.List;
import com.placementmanagement.entity.User;

public interface UserService {
    User registerUser(User user);
    List<User> getAllUsers();
    User getUserById(Long id);
	User updateUser(Long id, User user);
}
