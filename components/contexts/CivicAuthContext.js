import React, { createContext, useEffect, useMemo, useReducer } from "react";
import { useAuthRequest } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { civicAuthConfig } from "../../config/civicAuth";
import { useNotifications } from "./NotificationContext";

// Initial auth state
const initialState = {
  isLoading: false,
  isAuthenticated: false,
  user: null,
  accessToken: null,
  refreshToken: null,
  idToken: null,
  expiresIn: null,
};

// Context
export const CivicAuthContext = createContext({
  state: initialState,
  signIn: () => {},
  signOut: () => {},
});

// Needed for closing browser session after auth
WebBrowser.maybeCompleteAuthSession();

export const CivicAuthProvider = ({ config, children }) => {
  const { sendPushNotification } = useNotifications();
  const finalConfig = useMemo(() => {
    return { ...civicAuthConfig, ...config };
  }, [config]);

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: finalConfig.clientId,
      scopes: finalConfig.scopes,
      redirectUri: finalConfig.redirectUri,
      usePKCE: true,
    },
    {
      authorizationEndpoint: finalConfig.authorizationEndpoint,
      tokenEndpoint: finalConfig.tokenEndpoint,
    }
  );



  const [authState, dispatch] = useReducer((prevState, action) => {
  switch (action.type) {
    case "LOADING_START":
      return { ...prevState, isLoading: true };
    case "LOADING_END":
      return { ...prevState, isLoading: false };
    case "SIGN_IN":
      return {
        ...prevState,
        isAuthenticated: true,
        accessToken: action.payload.access_token,
        idToken: action.payload.id_token,
        expiresIn: action.payload.expires_in,
      };
    case "USER_INFO":
      return {
        ...prevState,
        user: action.payload,
      };
    case "SIGN_OUT":
      return initialState;
    default:
      return prevState;
  }
}, initialState);



  // const [authState, dispatch] = useReducer((prevState, action) => {
  //   // console.debug(action.type, action.payload);
  //   switch (action.type) {
  //     case "SIGN_IN":
  //       return {
  //         ...prevState,
  //         isAuthenticated: true,
  //         accessToken: action.payload.access_token,
  //         idToken: action.payload.id_token,
  //         expiresIn: action.payload.expires_in,
  //       };
  //     case "USER_INFO":
  //       return {
  //         ...prevState,
  //         user: action.payload,
  //       };
  //     case "SIGN_OUT":
  //       return initialState;
  //     default:
  //       return prevState;
  //   }
  // }, initialState);

  const civicAuthContext = useMemo(() => ({
    state: authState,
    signIn: () => {
      promptAsync();
    },
    signOut: async () => {
      if (!authState.idToken) {
        throw new Error("No idToken found");
      }

      try {
        const endSessionUrl = new URL(finalConfig.endSessionEndpoint);
        endSessionUrl.searchParams.append("client_id", finalConfig.clientId);
        endSessionUrl.searchParams.append("id_token_hint", authState.idToken);
        endSessionUrl.searchParams.append("post_logout_redirect_uri", finalConfig.redirectUri);

        await WebBrowser.openAuthSessionAsync(
          endSessionUrl.toString(),
          finalConfig.redirectUri
        );

        dispatch({ type: "SIGN_OUT" });
      } catch (e) {
        console.warn(e);
      }
    },
  }), [authState, promptAsync, finalConfig]);

  useEffect(() => {
    

    const getToken = async ({ code, codeVerifier, redirectUri }) => {
      dispatch({ type: "LOADING_START" });
      try {
        const tokenRes = await fetch(finalConfig.tokenEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            grant_type: "authorization_code",
            client_id: finalConfig.clientId,
            code,
            code_verifier: codeVerifier || "",
            redirect_uri: redirectUri,
          }).toString(),
        });

        if (tokenRes.ok) {
          const payload = await tokenRes.json();
          dispatch({ type: "SIGN_IN", payload });
        }
      } catch (e) {
        console.warn("Token fetch failed", e);
      } finally {
        dispatch({ type: "LOADING_END" });
      }
    };
    
    // const getToken = async ({ code, codeVerifier, redirectUri }) => {
    //   try {
    //     const tokenRes = await fetch(finalConfig.tokenEndpoint, {
    //       method: "POST",
    //       headers: {
    //         Accept: "application/json",
    //         "Content-Type": "application/x-www-form-urlencoded",
    //       },
    //       body: new URLSearchParams({
    //         grant_type: "authorization_code",
    //         client_id: finalConfig.clientId,
    //         code,
    //         code_verifier: codeVerifier || "",
    //         redirect_uri: redirectUri,
    //       }).toString(),
    //     });

    //     if (tokenRes.ok) {
    //       const payload = await tokenRes.json();
    //       dispatch({ type: "SIGN_IN", payload });
    //     }
    //   } catch (e) {
    //     console.warn("Token fetch failed", e);
    //   }
    // };

    if (response?.type === "success") {
      const { code } = response.params;
      getToken({
        code,
        codeVerifier: request?.codeVerifier,
        redirectUri: finalConfig.redirectUri || "",
      });
    } else if (response?.type === "error") {
      console.warn("Authentication error:", response.error);
    }
  }, [dispatch, finalConfig, request?.codeVerifier, response]);

  useEffect(() => {


    const getUserInfo = async () => {
      dispatch({ type: "LOADING_START" });
      try {
        const res = await fetch(finalConfig.userInfoEndpoint || "", {
          headers: {
            Authorization: `Bearer ${authState.accessToken}`,
          },
        });

        if (res.ok) {
          sendPushNotification(
            "New Login Detected!",
            "There was a successful login on your account. If this wasn't you, please reach out to us."
          );
          const user = await res.json();
          dispatch({ type: "USER_INFO", payload: user });
        }
      } catch (e) {
        console.warn("User info fetch failed", e);
      } finally {
        dispatch({ type: "LOADING_END" });
      }
    };
    // const getUserInfo = async () => {
    //   try {
    //     const token = authState.accessToken;
    //     const res = await fetch(finalConfig.userInfoEndpoint || "", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });

    //     if (res.ok) {
    //       sendPushNotification(
    //         "New Login Detected!",
    //         "There was a successful login on your account. If this wasn't you, please reachout to us."
    //       );
    //       const user = await res.json();
    //       dispatch({ type: "USER_INFO", payload: user });
    //     }
    //   } catch (e) {
    //     console.warn("User info fetch failed", e);
    //   }
    // };

    if (authState.isAuthenticated) {
      getUserInfo();
    }
  }, [
    authState.accessToken,
    authState.isAuthenticated,
    dispatch,
    finalConfig.userInfoEndpoint,
  ]);

  return (
    <CivicAuthContext.Provider value={civicAuthContext}>
      {children}
    </CivicAuthContext.Provider>
  );
};
