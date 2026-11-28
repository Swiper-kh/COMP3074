package com.example.webservicecontacts.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.ListItem
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.example.webservicecontacts.model.User
import com.example.webservicecontacts.network.RetrofitInstance

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ContactListScreen(
    onContactClick: (Int) -> Unit
) {
    var uiState by remember {
        mutableStateOf<UsersUiState>(UsersUiState.Loading)
    }

    // Changing this number re-runs the LaunchedEffect (used by Retry)
    var reloadKey by remember { mutableIntStateOf(0) }

    // Text typed in the search field
    var query by rememberSaveable { mutableStateOf("") }

    // Runs when the screen first appears, and again after Retry
    LaunchedEffect(reloadKey) {
        uiState = UsersUiState.Loading
        uiState = try {
            val users = RetrofitInstance.api.getUsers()
            UsersUiState.Success(users)
        } catch (e: Exception) {
            UsersUiState.Error(
                e.message ?: "Unable to load contacts."
            )
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Contacts") }
            )
        }
    ) { paddingValues ->

        when (val state = uiState) {

            UsersUiState.Loading -> {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues),
                    contentAlignment = Alignment.Center
                ) {
                    CircularProgressIndicator()
                }
            }

            is UsersUiState.Error -> {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues)
                        .padding(24.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(16.dp)
                    ) {
                        Text(
                            text = "Error: ${state.message}",
                            textAlign = TextAlign.Center
                        )
                        Button(onClick = { reloadKey++ }) {
                            Text("Retry")
                        }
                    }
                }
            }

            is UsersUiState.Success -> {
                // Filter the downloaded list by name
                val filteredUsers = state.users.filter {
                    it.name.contains(query.trim(), ignoreCase = true)
                }

                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues)
                ) {
                    OutlinedTextField(
                        value = query,
                        onValueChange = { query = it },
                        label = { Text("Search by name") },
                        leadingIcon = {
                            Icon(Icons.Filled.Search, contentDescription = null)
                        },
                        singleLine = true,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 8.dp)
                    )

                    if (filteredUsers.isEmpty()) {
                        Text(
                            text = "No contacts match \"$query\".",
                            modifier = Modifier.padding(24.dp)
                        )
                    }

                    LazyColumn(
                        modifier = Modifier.fillMaxSize()
                    ) {
                        items(
                            items = filteredUsers,
                            key = { it.id }
                        ) { user ->
                            ContactRow(
                                user = user,
                                onClick = {
                                    onContactClick(user.id)
                                }
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun ContactRow(
    user: User,
    onClick: () -> Unit
) {
    ListItem(
        headlineContent = {
            // Each row shows a ☘ before the contact's name
            Text(
                text = "☘ ${user.name}",
                fontWeight = FontWeight.SemiBold
            )
        },
        supportingContent = {
            Text(user.email)
        },
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    )

    HorizontalDivider()
}
