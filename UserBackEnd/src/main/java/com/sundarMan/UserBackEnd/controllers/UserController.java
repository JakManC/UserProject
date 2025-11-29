package com.sundarMan.UserBackEnd.controllers;

import com.sundarMan.UserBackEnd.models.User;
import com.sundarMan.UserBackEnd.payload.LoginRequest;
import com.sundarMan.UserBackEnd.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/userBackEnd")
@CrossOrigin("http://localhost:5173")
public class UserController
{

    @Autowired
    private UserService userService;

    @PostMapping("/public/registerUser")
    public ResponseEntity<User> registerUserByC(@RequestBody User regUser)
    {
        User user=userService.regUserByS(regUser);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @GetMapping("/admin/getAllUsers")
    public ResponseEntity<List<User>> getAllUsersByC()
    {
        List<User> users=userService.getAllUserByS();
        return new ResponseEntity<>(users, HttpStatus.OK);

    }

    @PostMapping("/public/loginUser")
    public ResponseEntity<User> loginUserByC(@RequestBody LoginRequest request)
    {
        User user=userService.loginUserByS(request);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @PutMapping("/public/increCountBy1/{id}")
    public ResponseEntity<User> updateUserCount(@PathVariable String id)
    {
        User user=userService.updateUserCountByS(id);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }








}
