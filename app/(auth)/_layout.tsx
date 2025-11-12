import { Stack } from "expo-router";

const AuthLayout = () => {
  return (
    <Stack initialRouteName="login" screenOptions={{ headerShown: false }} />
  );
};

export default AuthLayout;
