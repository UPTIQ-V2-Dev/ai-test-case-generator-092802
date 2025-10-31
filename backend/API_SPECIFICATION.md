# API Specification

## Database Models

```prisma
model User {
  id              Int      @id @default(autoincrement())
  email           String   @unique
  name            String?
  password        String
  role            String   @default("USER")
  isEmailVerified Boolean  @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  tokens          Token[]
  testCaseSets    TestCaseSet[]
}

model Token {
  id          Int       @id @default(autoincrement())
  token       String
  type        String
  expires     DateTime
  blacklisted Boolean   @default(false)
  createdAt   DateTime  @default(now())
  user        User      @relation(fields: [userId], references: [id])
  userId      Int
}

model TestCaseSet {
  id          String    @id @default(cuid())
  projectName String
  moduleName  String
  createdBy   String
  date        String
  version     String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  testCases   TestCase[]
  user        User      @relation(fields: [userId], references: [id])
  userId      Int
}

model TestCase {
  id             String    @id @default(cuid())
  testCaseId     String
  testScenario   String
  testCase       String
  preCondition   String
  testSteps      String[]
  testData       String
  expectedResult String
  postCondition  String
  actualResult   String?
  status         String?
  testCaseSet    TestCaseSet @relation(fields: [testCaseSetId], references: [id])
  testCaseSetId  String
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
}
```

## Authentication APIs

---

EP: POST /auth/register
DESC: Register a new user account.
IN: body:{name:str!, email:str!, password:str!}
OUT: 201:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing required fields", "409":"Email already exists", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/register -H "Content-Type: application/json" -d '{"name":"John Doe","email":"john@example.com","password":"Password123!"}'
EX_RES_201: {"user":{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-31T11:00:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-07T10:00:00Z"}}}

---

EP: POST /auth/login
DESC: Authenticate user with email and password.
IN: body:{email:str!, password:str!}
OUT: 200:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing required fields", "401":"Incorrect email or password", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/login -H "Content-Type: application/json" -d '{"email":"john@example.com","password":"Password123!"}'
EX_RES_200: {"user":{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-31T11:00:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-07T10:00:00Z"}}}

---

EP: POST /auth/logout
DESC: Logout user and blacklist refresh token.
IN: body:{refreshToken:str!}
OUT: 204:{}
ERR: {"400":"Invalid input, missing refresh token", "401":"Invalid refresh token", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/logout -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_204: {}

---

EP: POST /auth/refresh
DESC: Refresh access token using refresh token.
IN: body:{refreshToken:str!}
OUT: 200:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing refresh token", "401":"Invalid refresh token", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/refresh -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_200: {"user":{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-31T11:00:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-07T10:00:00Z"}}}

## Test Case Management APIs

---

EP: POST /api/generate-test-cases
DESC: Generate test cases based on project info and scenario.
IN: body:{projectInfo:{projectName:str!, moduleName:str!, createdBy:str!, date:str!, version:str}, scenario:str!}
OUT: 200:{testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}], success:bool, message:str}
ERR: {"400":"Invalid input, missing required fields", "401":"Unauthorized", "500":"Internal server error"}
EX_REQ: curl -X POST /api/generate-test-cases -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"scenario":"User login functionality testing"}'
EX_RES_200: {"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password and verify successful login","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to Gmail login page","Enter valid username in email field","Enter valid password in password field","Click on Sign In button"],"testData":"Valid Username: test@gmail.com, Valid Password: Test@123","expectedResult":"User should be logged in successfully and redirected to Gmail inbox","postCondition":"User is logged in and Gmail inbox is displayed","actualResult":"","status":""}],"success":true,"message":"Test cases generated successfully"}

---

EP: POST /api/test-cases
DESC: Save a new test case set.
IN: body:{projectInfo:{projectName:str!, moduleName:str!, createdBy:str!, date:str!, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}]}
OUT: 201:{id:str, projectInfo:{projectName:str, moduleName:str, createdBy:str, date:str, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}], createdAt:str, updatedAt:str}
ERR: {"400":"Invalid input, missing required fields", "401":"Unauthorized", "500":"Internal server error"}
EX_REQ: curl -X POST /api/test-cases -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to login page"],"testData":"Valid credentials","expectedResult":"Successful login","postCondition":"User logged in","actualResult":"","status":""}]}'
EX_RES_201: {"id":"set-123","projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to login page"],"testData":"Valid credentials","expectedResult":"Successful login","postCondition":"User logged in","actualResult":"","status":""}],"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"}

---

EP: GET /api/test-cases
DESC: Get all test case sets for authenticated user.
IN: query:{page:int, limit:int, sortBy:str}
OUT: 200:arr[{id:str, projectInfo:{projectName:str, moduleName:str, createdBy:str, date:str, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}], createdAt:str, updatedAt:str}]
ERR: {"401":"Unauthorized", "500":"Internal server error"}
EX_REQ: curl -X GET "/api/test-cases?page=1&limit=10" -H "Authorization: Bearer <token>"
EX_RES_200: [{"id":"set-123","projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to login page"],"testData":"Valid credentials","expectedResult":"Successful login","postCondition":"User logged in","actualResult":"","status":""}],"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"}]

---

EP: GET /api/test-cases/{id}
DESC: Get a specific test case set by ID.
IN: params:{id:str!}
OUT: 200:{id:str, projectInfo:{projectName:str, moduleName:str, createdBy:str, date:str, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}], createdAt:str, updatedAt:str}
ERR: {"401":"Unauthorized", "404":"Test case set not found", "500":"Internal server error"}
EX_REQ: curl -X GET /api/test-cases/set-123 -H "Authorization: Bearer <token>"
EX_RES_200: {"id":"set-123","projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to login page"],"testData":"Valid credentials","expectedResult":"Successful login","postCondition":"User logged in","actualResult":"","status":""}],"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:00:00Z"}

---

EP: PUT /api/test-cases/{id}
DESC: Update a specific test case set.
IN: params:{id:str!}, body:{projectInfo:{projectName:str, moduleName:str, createdBy:str, date:str, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}]}
OUT: 200:{id:str, projectInfo:{projectName:str, moduleName:str, createdBy:str, date:str, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}], createdAt:str, updatedAt:str}
ERR: {"400":"Invalid input", "401":"Unauthorized", "404":"Test case set not found", "500":"Internal server error"}
EX_REQ: curl -X PUT /api/test-cases/set-123 -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"projectInfo":{"projectName":"Updated Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.1"}}'
EX_RES_200: {"id":"set-123","projectInfo":{"projectName":"Updated Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.1"},"testCases":[{"id":"1","testCaseId":"TC_LOGIN_001","testScenario":"Verify login with valid credentials","testCase":"Enter valid username and password","preCondition":"User should have a valid Gmail account","testSteps":["Navigate to login page"],"testData":"Valid credentials","expectedResult":"Successful login","postCondition":"User logged in","actualResult":"","status":""}],"createdAt":"2025-10-31T10:00:00Z","updatedAt":"2025-10-31T10:30:00Z"}

---

EP: DELETE /api/test-cases/{id}
DESC: Delete a specific test case set.
IN: params:{id:str!}
OUT: 204:{}
ERR: {"401":"Unauthorized", "404":"Test case set not found", "500":"Internal server error"}
EX_REQ: curl -X DELETE /api/test-cases/set-123 -H "Authorization: Bearer <token>"
EX_RES_204: {}

## Export APIs

---

EP: POST /api/export/excel
DESC: Export test case set to Excel format.
IN: body:{testCaseSet:{id:str!, projectInfo:{projectName:str!, moduleName:str!, createdBy:str!, date:str!, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}]}, format:str!}
OUT: 200:{file:blob}
ERR: {"400":"Invalid input", "401":"Unauthorized", "404":"Test case set not found", "500":"Internal server error"}
EX_REQ: curl -X POST /api/export/excel -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"testCaseSet":{"id":"set-123","projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[]},"format":"excel"}' --output test-cases.xlsx
EX_RES_200: [Binary Excel file content]

---

EP: POST /api/export/pdf
DESC: Export test case set to PDF format.
IN: body:{testCaseSet:{id:str!, projectInfo:{projectName:str!, moduleName:str!, createdBy:str!, date:str!, version:str}, testCases:arr[{id:str, testCaseId:str, testScenario:str, testCase:str, preCondition:str, testSteps:arr[str], testData:str, expectedResult:str, postCondition:str, actualResult:str, status:str}]}, format:str!}
OUT: 200:{file:blob}
ERR: {"400":"Invalid input", "401":"Unauthorized", "404":"Test case set not found", "500":"Internal server error"}
EX_REQ: curl -X POST /api/export/pdf -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"testCaseSet":{"id":"set-123","projectInfo":{"projectName":"Gmail Application","moduleName":"Login Module","createdBy":"QA Tester","date":"2025-10-31","version":"1.0"},"testCases":[]},"format":"pdf"}' --output test-cases.pdf
EX_RES_200: [Binary PDF file content]