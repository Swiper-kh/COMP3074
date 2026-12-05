# COMP3074 Lab – Consuming an External Web Service with React Native

Amran Hawaga – 101563789

Expo (React Native) Contact List app that consumes the JSONPlaceholder REST API.

- **Contacts** – `GET /users` with `fetch` + `async/await`, rendered in a `FlatList` (name + email).
- **Contact Details** – receives `userId` as a route param and calls `GET /users/{id}`; shows ID, username, email, phone, website, address + geo, and company.
- **Phone** – tapping the number calls `Linking.openURL('tel:...')` to open the Android dialer.
- Loading (`ActivityIndicator`) and error states on both screens.
- Navigation with React Navigation native stack (header Back button).

## Structure
```
App.js
src/api/usersApi.js
src/components/ContactRow.js
src/components/DetailRow.js
src/screens/ContactListScreen.js
src/screens/ContactDetailsScreen.js
```

## Run on the Android Emulator
```bash
npm install
npx expo start --android
```
(Start an emulator in Android Studio → Device Manager first.)
