// src/utils/cookie.util.ts
import Cookies from "js-cookie";

export const setCookie = (name: string, value: string) => {
  Cookies.set(name, value, {
    path: "/",
    sameSite: "strict",
  });
};

export const getCookie = (name: string): string | null => {
  return Cookies.get(name) ?? null;
};

export const deleteCookie = (
  name: string,
  options: Cookies.CookieAttributes = {}
) => {
  Cookies.remove(name, {
    path: "/",
    ...options,
  });
};
