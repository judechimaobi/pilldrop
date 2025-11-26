import * as AuthSession from "expo-auth-session";

if (!process.env.EXPO_PUBLIC_CLIENTID) {
  throw new Error("Missing EXPO_PUBLIC_CLIENTID environment variable");
}
if (!process.env.EXPO_PUBLIC_APP_SCHEME) {
  throw new Error("Missing EXPO_PUBLIC_APP_SCHEME environment variable");
}
if (!process.env.EXPO_PUBLIC_CIVIC_AUTH_URL) {
  throw new Error("Missing EXPO_PUBLIC_CIVIC_AUTH_URL environment variable");
}

export const civicAuthConfig = {
  clientId: process.env.EXPO_PUBLIC_CLIENTID,
  authorizationEndpoint: process.env.EXPO_PUBLIC_CIVIC_AUTH_URL + "/auth",
  tokenEndpoint: process.env.EXPO_PUBLIC_CIVIC_AUTH_URL + "/token",
  userInfoEndpoint: process.env.EXPO_PUBLIC_CIVIC_AUTH_URL + "/userinfo",
  endSessionEndpoint: process.env.EXPO_PUBLIC_CIVIC_AUTH_URL + "/session/end",

  // Redirect URI
  // redirectUri: AuthSession.makeRedirectUri({
  //   scheme: 'restock',
  //   useProxy: true,
  // }),
  redirectUri: AuthSession.makeRedirectUri({ useProxy: true }),

  scopes: ["openid", "profile", "email"],
};

// Validate config completeness
export const validateConfig = (config) => {
  const requiredFields = [
    "clientId",
    "authorizationEndpoint",
    "tokenEndpoint",
    "redirectUri",
  ];

  return requiredFields.every((field) => {
    const value = config[field];
    return value && typeof value === "string" && !value.includes("placeholder");
  });
};

// Log current config status
export const logConfigStatus = () => {
  const config = civicAuthConfig;
  const isValid = validateConfig(config);

  console.log("🔧 Civic Auth Configuration Status:");
  console.log(`   Valid: ${isValid ? "✅" : "❌"}`);
  console.log(`   Client ID: ${config.clientId === "your-civic-client-id" ? "❌ Not set" : "✅ Set"}`);
  console.log(`   Authorization Endpoint: ${config.authorizationEndpoint}`);
  console.log(`   Token Endpoint: ${config.tokenEndpoint}`);
  console.log(`   Redirect URI: ${config.redirectUri}`);
  console.log(`   Scopes: ${config.scopes.join(", ")}`);

  if (!isValid) {
    console.log(
      "\n⚠️  Please update your environment variables or configuration file with real Civic Auth credentials."
    );
  }
};
