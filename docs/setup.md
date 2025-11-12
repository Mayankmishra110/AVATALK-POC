# Project Setup Commands

All commands assume you are inside the project root (`C:\Users\TECQNIO\Desktop\Cenomi\AvaTalk POC`).

## 1. Install JavaScript dependencies

```bash
yarn install
```

If you are setting up the project from scratch, install the required runtime and tooling packages:

```bash
yarn add @livekit/react-native @tanstack/react-query axios zustand \
  react-navigation react-native-permissions react-native-gesture-handler \
  react-native-reanimated react-native-safe-area-context react-native-screens \
  @react-navigation/native-stack react-native-config @react-native-async-storage/async-storage
```

Install dev tooling:

```bash
yarn add -D typescript eslint prettier @types/react @types/react-native \
  @babel/core @babel/runtime @react-native/eslint-config \
  eslint-config-prettier eslint-plugin-import eslint-plugin-prettier \
  eslint-plugin-react eslint-plugin-react-hooks react-native-typescript-transformer
```

## 2. iOS native dependencies

```bash
cd ios
pod install
cd ..
```

## 3. Environment variables

Copy the sample and edit values:

```bash
copy env.sample .env   # Windows PowerShell: Copy-Item env.sample .env
```

Required keys:

```
LIVEKIT_WS_URL=wss://your-livekit-domain
API_BASE_URL=https://your-backend-domain
RECORDING_WS_URL=wss://your-backend-domain/ws/interview/record
```

## 4. Running the app

Android emulator:

```bash
yarn android
```

iOS simulator:

```bash
yarn ios
```

## 5. Tooling scripts

Type checking:

```bash
yarn tsc
```

Linting:

```bash
yarn lint
```

Formatting:

```bash
yarn prettier
```

