package com.acniel.endpoints_practice.controllers;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.acniel.endpoints_practice.models.EndpointModel;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@RequestMapping("/api")
public class EndpointsController {

    private List<EndpointModel> usersList = new ArrayList<>();
    private AtomicLong idGenerator = new AtomicLong(1);

    @GetMapping
    public List<EndpointModel> getUsers() {
        return usersList;
    }

    @PostMapping
    public List<EndpointModel> createUser(@RequestBody EndpointModel user) {
        user.setId(idGenerator.getAndIncrement());

        usersList.add(user);
        return usersList;
    }

    @DeleteMapping("/{id}")
    public List<EndpointModel> deleteUsers(@PathVariable long id) {
        usersList.removeIf(user -> user.getId() == id);
        return usersList;
    }

    @PutMapping("/{id}")
    public ResponseEntity<List<EndpointModel>> updateUser(@PathVariable long id,
            @RequestBody EndpointModel updateUser) {
        Optional<EndpointModel> existing = usersList.stream()
                .filter(user -> user.getId() == id)
                .findFirst();

        if (existing.isPresent()) {
            EndpointModel user = existing.get();
            user.setName(updateUser.getName());
            user.setAge(updateUser.getAge());
            return ResponseEntity.ok(usersList);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

}
