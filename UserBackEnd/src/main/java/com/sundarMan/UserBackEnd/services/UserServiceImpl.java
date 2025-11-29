package com.sundarMan.UserBackEnd.services;

import com.sundarMan.UserBackEnd.models.User;
import com.sundarMan.UserBackEnd.payload.LoginRequest;
import com.sundarMan.UserBackEnd.repositories.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private UserRepo userRepo;

    @Override
    public User regUserByS(User regUser) {
        regUser.setCount(0);

        return

                userRepo.save(regUser);
    }

    @Override
    public List<User> getAllUserByS() {
        List<User> all = userRepo.findAll();
        if (all.isEmpty()) {
            return null;
        } else {
            return all;
        }
    }

    @Override
    public User loginUserByS(LoginRequest request) {
        Optional<User> user = userRepo.findByEmail(request.getEmail());
        if (user.isPresent()) {
            String passWord = user.get().getPassWord();
            if (passWord.equals(request.getPassWord())) {
                return user.get();

            }
        }
        return null;
    }

    @Override
    public User updateUserCountByS(String id) {
        Optional<User> usr = userRepo.findById(id);
        if (usr.isPresent()) {
            usr.get().setCount(usr.get().getCount() + 1);
            return userRepo.save(usr.get());

        }
        return null;
    }


}
