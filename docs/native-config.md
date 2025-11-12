# Native Permissions Configuration

## iOS (`ios/YourApp/Info.plist`)

Add the following permission descriptions:

```
<key>NSCameraUsageDescription</key>
<string>Camera access required for interview video calls.</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access required for audio calls.</string>
```

## Android (`android/app/src/main/AndroidManifest.xml`)

Ensure these permissions are present:

```
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
```

> Bluetooth permission is required on Android 12+ to access headset microphones.

