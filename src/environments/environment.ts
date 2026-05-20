// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const BASE_URL = 'http://localhost:8080/v1';

export const environment = {
  production: false,
  apiUrl: `${BASE_URL}`,
  urlUploads: `${BASE_URL}/uploads/`,
  tokenKey: "xolo_token",
  userKey: "xolo_user"
};
