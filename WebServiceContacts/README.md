# WebServiceContacts – Consuming an External Web Service

**COMP3074 – Mobile App Development I**
**Student:** Amran Hawaga – 101563789

A Contact List app (Kotlin + Jetpack Compose) that downloads users from the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) REST service with
Retrofit. Tapping a contact opens a details screen with the full user record,
and tapping the phone number opens the Android dialer.

## App flow
```
Contact List  --tap a contact-->  Contact Details  --tap phone-->  Android Dialer
```

## Features
- `INTERNET` permission in `AndroidManifest.xml`
- Retrofit + Gson converter, `GET /users` and `GET /users/{id}`
- Nested Kotlin data classes for `address`, `geo` and `company`
- `LaunchedEffect` + `suspend` functions for loading off the main thread
- Loading / Success / Error UI state (`UsersUiState` sealed interface)
- `LazyColumn` contact list, each name prefixed with ☘
- Navigation Compose: `contacts` → `details/{userId}` (only the ID is passed)
- Scrollable details screen showing ID, username, email, phone, website, address, geo and company
- Phone number opens the dialer with `ACTION_DIAL` and a `tel:` URI (no `CALL_PHONE` permission needed)
- `<queries>` block in the manifest so `resolveActivity()` can find the dialer on Android 11+

### Extension tasks done
- Search field that filters contacts by name
- Retry button on the error state
- Email opens an email app (`ACTION_SENDTO` + `mailto:`)
- Website opens in a browser (`ACTION_VIEW` + `https:`)
- Latitude/longitude open in a map app (`ACTION_VIEW` + `geo:`)
- Icons for phone, email, website and location

## Project structure
```
com.example.webservicecontacts
├── MainActivity.kt
├── ContactApp.kt              (NavHost with the two destinations)
├── model
│   └── User.kt                (User, Address, Geo, Company)
├── network
│   ├── JsonPlaceholderApi.kt  (Retrofit interface)
│   └── RetrofitInstance.kt    (Retrofit builder, base URL)
└── ui
    ├── UsersUiState.kt
    ├── ContactListScreen.kt
    └── ContactDetailsScreen.kt (details UI + intent helpers)
```

## How it works
1. `ContactListScreen` starts in the `Loading` state. Its `LaunchedEffect` calls
   `RetrofitInstance.api.getUsers()`.
2. Retrofit sends `GET https://jsonplaceholder.typicode.com/users`, and Gson turns
   the JSON array into a `List<User>`. Gson matches JSON keys to property names.
3. The state becomes `Success(users)`, Compose recomposes, and the `LazyColumn` shows the names.
   If the request throws (e.g. no internet), the state becomes `Error` and the message plus a Retry button are shown instead of crashing.
4. Tapping a row calls `navController.navigate("details/$id")`.
5. `ContactDetailsScreen` reads the ID with `toIntOrNull()` and makes a second
   request, `GET /users/{id}`, then shows the full record.
6. Tapping the phone number builds `Intent(ACTION_DIAL, Uri.parse("tel:..."))`. The dialer opens with
   the number, and the user still decides whether to call.

## Testing
| Test | Expected result |
|---|---|
| Launch app | Loading indicator, then the remote contact list |
| Contact names | JSONPlaceholder names visible in the LazyColumn |
| Select contact | Navigates to that user's details |
| Complete data | ID, username, email, phone, website, address, geo and company visible |
| Back navigation | Back arrow returns to the list |
| Tap phone | Dialer opens with the number |
| Network failure (airplane mode) | Error message + Retry, no crash |

## Screenshot
![App running](screenshot.png)
