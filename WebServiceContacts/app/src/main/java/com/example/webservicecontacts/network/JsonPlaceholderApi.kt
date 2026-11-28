package com.example.webservicecontacts.network

import com.example.webservicecontacts.model.User
import retrofit2.http.GET
import retrofit2.http.Path

interface JsonPlaceholderApi {

    // GET https://jsonplaceholder.typicode.com/users
    @GET("users")
    suspend fun getUsers(): List<User>

    // GET https://jsonplaceholder.typicode.com/users/{id}
    @GET("users/{id}")
    suspend fun getUser(
        @Path("id") id: Int
    ): User
}
