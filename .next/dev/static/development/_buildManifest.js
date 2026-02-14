self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/pages/index.js"
  ],
  "/_error": [
    "static/chunks/pages/_error.js"
  ],
  "/student": [
    "static/chunks/pages/student.js"
  ],
  "/student/add": [
    "static/chunks/pages/student/add.js"
  ],
  "/student/edit/[id]": [
    "static/chunks/pages/student/edit/[id].js"
  ],
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/_app",
    "/_error",
    "/about",
    "/api/classes",
    "/api/hello",
    "/api/sections",
    "/api/students",
    "/student",
    "/student/add",
    "/student/edit/[id]"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()