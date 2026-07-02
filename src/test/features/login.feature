Feature: User Authentication tests
Background: 
Given User navigates to the application
And User clicks on the login link

Scenario: Login should be success
And User enters the username as "reshma"
And  User enters the password as "Resh@123"
When User clicks on the login button
Then login should be success

Scenario: Login should not be success
And User enters the username as "reshma"
And  User enters the password as ""
When User clicks on the login button
Then login should fail