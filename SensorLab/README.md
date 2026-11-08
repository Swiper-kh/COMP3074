# SensorLab – Reading Android Device Sensors

**COMP3074 – Mobile App Development I**
**Student:** Amran Hawaga – 101563789

An Android app (Kotlin + Jetpack Compose) that reads the ambient temperature sensor, the gyroscope and the accelerometer, and shows live readings on screen.

## Features
- Jetpack Compose UI with one card per sensor
- Ambient temperature in °C, or a clear "not available" message
- Gyroscope X / Y / Z angular velocity in rad/s
- Accelerometer X / Y / Z in m/s² (independent practice extension)
- Listeners registered in `onResume()` and unregistered in `onPause()`
- No crash when a sensor is missing (`getDefaultSensor()` null check)

## Sensor availability on my test device
Device: Pixel 8 API 35 (Android Emulator)

| Sensor | Available? |
|---|---|
| Ambient temperature | Yes (emulated, set to 22 °C via Extended Controls) |
| Gyroscope | Yes (emulated; 0 rad/s while still) |
| Accelerometer | Yes (emulated; ~9.81 m/s² on Y from gravity) |

## Screenshot
_Note:_ the emulator's ambient temperature sensor reports an invalid placeholder value until one is set, so the app ignores readings outside -50 °C to 100 °C.

![App running](screenshot.png)

## Reflection Questions

**1. Why must `getDefaultSensor()` be treated as potentially returning null?**
Android devices are not required to include every sensor. If the hardware is missing, `getDefaultSensor()` returns null, so the code must check before using it or the app will crash.

**2. Why should sensor listeners be unregistered when the activity is paused?**
Sensors keep running and draining the battery as long as a listener is registered. When the app is not visible, the data isn't needed, so unregistering in `onPause()` saves power and avoids unnecessary work.

**3. What is the difference between gyroscope angular velocity and device orientation?**
Angular velocity is how fast the device is rotating around each axis right now. Orientation is the device's actual position/angle in space. If the phone is held still at any angle, the gyroscope reads about zero even though the orientation is not zero.

**4. What units are used for the gyroscope values in this lab?**
Radians per second (rad/s).

**5. Why is battery temperature not a valid replacement for `TYPE_AMBIENT_TEMPERATURE`?**
Battery temperature measures the heat of the battery, which rises with charging and phone usage. It does not measure the air temperature around the device.

**6. How does `mutableStateOf` allow a `SensorEvent` callback to update the Compose UI?**
Values stored in `mutableStateOf` are observable by Compose. When `onSensorChanged()` writes a new value, Compose detects the change and automatically recomposes the parts of the UI that read that value.
