//registered in app.module.ts - all interceptors are registered in app.module.ts

import { HttpInterceptorFn } from "@angular/common/http";

const API_URL = "http://localhost:8083";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem("ecom-token");

  if (token && req.url.startsWith(API_URL)) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }
  return next(req);
};
