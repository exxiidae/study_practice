# Вход и регистрация (React Native, Expo)

По статье:
https://codeburst.io/making-a-login-app-using-react-native-and-hasura-without-redux-bb31d102038d

Состояние хранится без Redux. **Отличие от статьи:** вместо Hasura используется
локальное хранилище AsyncStorage (статья 2018 года, её серверная часть устарела).
Это учебная демонстрация: пароли не шифруются, настоящие пароли вводить нельзя.

## Запуск
    npx create-expo-app login --template blank
    cd login
    npx expo install @react-native-async-storage/async-storage
    (заменить App.js, добавить Home.js)
    npx expo start

## Скриншоты
![Вход](screenshots/login.png)
![Главный экран](screenshots/home.png)
