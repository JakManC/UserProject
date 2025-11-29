package com.sundarMan.UserBackEnd.services;

import com.sundarMan.UserBackEnd.models.User;
import com.sundarMan.UserBackEnd.payload.LoginRequest;

import java.util.List;

public interface UserService {
    User regUserByS(User regUser);

    List<User> getAllUserByS();


    User loginUserByS(LoginRequest request);

    User updateUserCountByS(String id);
}
