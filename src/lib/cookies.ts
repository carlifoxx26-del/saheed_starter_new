import Cookies from 'js-cookie';

// Sets a cookie that expires in 7 days by default, accessible across the whole site
export const setCookie = (name: string, value: string, days: number = 7) => {
  Cookies.set(name, value, { 
    expires: days, 
    path: '/', 
    sameSite: 'lax', // Protects against CSRF
    secure: typeof window !== 'undefined' && window.location.protocol === 'https:' // Only send over HTTPS in production
  });
};

// Retrieves a cookie value by name
export const getCookie = (name: string) => {
  return Cookies.get(name);
};

// Removes the cookie
export const deleteCookie = (name: string) => {
  Cookies.remove(name, { path: '/' });
};