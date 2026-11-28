package com.example.webservicecontacts.ui

import com.example.webservicecontacts.model.User

// The three states the contact list can be in while talking to the web service
sealed interface UsersUiState {
    data object Loading : UsersUiState
    data class Success(val users: List<User>) : UsersUiState
    data class Error(val message: String) : UsersUiState
}
