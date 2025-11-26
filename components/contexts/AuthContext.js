import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { CivicAuthContext } from './CivicAuthContext'; 
import {
  signUp,
  login,
  recoverPassword,
  verifyResetPasswordToken,
  resetPassword,
  getUserBillingAddresses,
  logout as logoutApi,
  updatePersonalInfo,
  updateBillingInfo,
  addPaymentMethod,
} from '../../utils/api';

import { getBaseURL } from '../../utils/apiConfig';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [userBillingAddresses, setUserBillingAddresses] = useState(null);
  const [loading, setLoading] = useState(true);

  // Civic state helpers
  const { state: civicState, signIn: civicSignIn, signOut: civicSignOut } = useContext(CivicAuthContext);

  const BASE_URL = getBaseURL();
  const SERVER_URL = `${BASE_URL}/civic-auth`;

  // Load user and tokens from AsyncStorage
  const loadAuthData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      const storedToken = await AsyncStorage.getItem('token');
      const storedRefreshToken = await AsyncStorage.getItem('refreshToken');

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedToken) setToken(storedToken);
      if (storedRefreshToken) setRefreshToken(storedRefreshToken);
    } catch (err) {
      console.error('Error loading auth data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Save tokens when they change
  useEffect(() => {
    if (token) {
      AsyncStorage.setItem('token', token);
    } else {
      AsyncStorage.removeItem('token');
    }

    if (refreshToken) {
      AsyncStorage.setItem('refreshToken', refreshToken);
    } else {
      AsyncStorage.removeItem('refreshToken');
    }
  }, [token, refreshToken]);

  // Load on app start
  useEffect(() => {
    loadAuthData();
  }, []);




/* -----------------------------------------------------------
+     Civic 
+  ----------------------------------------------------------- */
  useEffect(() => {
    const exchangeCivicToken = async () => {

      if (!civicState.isAuthenticated || !civicState.accessToken || !civicState.user) return;
      try {
        const res = await axios.post(`${SERVER_URL}/civic-login`, {
          state: civicState,
        });
        const { user, accessToken, refreshToken } = res.data;

        setUser(user);
        setToken(accessToken);
        setRefreshToken(refreshToken);

        console.log("LOGIN SUCCESSFUL. USER IS: ", user);

        await AsyncStorage.setItem('user', JSON.stringify(user));
        await AsyncStorage.setItem('refreshToken', refreshToken);
      } catch (err) {
        console.error('Civic token exchange failed:', err);
      }
    };

    exchangeCivicToken();
  }, [civicState.isAuthenticated, civicState.user]);








  // Fetch billing addresses when user changes
  useEffect(() => {
    const fetchBilling = async () => {
      if (!user) return;
      try {
        const data = await getUserBillingAddresses(user.id);
        setUserBillingAddresses(data);
      } catch (err) {
        console.error('Failed to load billing info', err);
        setUserBillingAddresses(null);
      }
    };

    fetchBilling();
  }, [user]);

  // Axios Interceptors
  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      async (config) => {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
          originalRequest._retry = true;
          try {
            const res = await axios.post(`${SERVER_URL}/refresh-token`, {
              refreshToken,
            });

            const newToken = res.data.accessToken;
            setToken(newToken);
            originalRequest.headers['Authorization'] = `Bearer ${newToken}`;

            return axios(originalRequest); // Retry original request
          } catch (refreshErr) {
            console.error('Token refresh failed:', refreshErr);
            await logout();
            return Promise.reject(refreshErr);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, [token, refreshToken]);

  // Auth Actions
  const loginUser = async (credentials) => {
    const res = await login(credentials);
    setUser(res.user);
    setToken(res.accessToken);
    setRefreshToken(res.refreshToken);

    await AsyncStorage.setItem('user', JSON.stringify(res.user));
    await AsyncStorage.setItem('refreshToken', res.refreshToken);
  };

  const signUpUser = async (data) => {
    const res = await signUp(data);
    setUser(res.user);
    setToken(res.accessToken);
    setRefreshToken(res.refreshToken);

    await AsyncStorage.setItem('user', JSON.stringify(res.user));
    await AsyncStorage.setItem('refreshToken', res.refreshToken);
  };

  const logout = async () => {
    await logoutApi();
    setUser(null);
    setToken(null);
    setRefreshToken(null);
    await AsyncStorage.multiRemove(['user', 'token', 'refreshToken']);
    civicSignOut();
  };

  const updateUser = (updatedUser) => {
    const newUser = { ...user, ...updatedUser };
    setUser(newUser);
    AsyncStorage.setItem('user', JSON.stringify(newUser));
  };

  const editBillingInfo = (updatedInfo) => {
    setUserBillingAddresses((prev) => ({
      ...prev,
      ...updatedInfo,
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        userBillingAddresses,
        loading,
        login: loginUser,
        signUp: signUpUser,
        logout,
        updateUser,
        editBillingInfo,
        recoverPassword,
        verifyResetPasswordToken,
        resetPassword,
        updatePersonalInfo,
        updateBillingInfo,
        addPaymentMethod,
        loginWithCivic: civicSignIn,
        civicState,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

