TC001:
Page Loads successfully
Preconditions: none
Post condititons: title must be visible
Expected Result: Pass
Actual Result: Pass

TC002:
User can create an account successfully
Preconditions: none
Post condititons: Account must be created
Expected Result: pass
Actual Result: pass

TC003:
User can login successfully
Preconditions: user must have an existing account
Post condititons: Account must be created
Expected Result: pass
Actual Result: pass

TC004:
Response from backend
Preconditions: backend must be running at http://localhost:3000
Post condititons: frontend must display a message from backend
Expected Result: frontend displays the exact response returned by GET http://localhost:3000
Actual Result: Pass (Playwright)

TC005:
Admin can add books
Preconditions: admin must be logged in
postcondition: the book must be visible
Expected result: pass
Actual Result: pass

TC006
Admin Can delete books
Preconditions: admin must be logged in
postcondition: the book must not visible
Expected result: pass
Actual Result: pass

TC007
Admin Can edit books
Preconditions: admin must be logged in
postcondition: the book must be visible
Expected result:
Actual Result

TC007
Profile must display user info
Preconditions: admin must be logged in
postcondition: info must be visible
Expected result:
Actual Result

TCOO8
System Must display books
Preconditions: none
postcondition: books must be visible
Expected result:
Actual Result

TC009
System Must display book info
Preconditions: none
postcondition: book INFO must be visible
Expected result:
Actual Result
