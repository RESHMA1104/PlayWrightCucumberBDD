Feature: Register Tutorials Ninja Web Application
Background: 
Given Users Navigates to Tutorials Ninja Website
And User clicks on the MyAccount link
And User Clicks on the Register link

Scenario: Registeration is Success
And User enters the FName as "Reshma"
And User enters the LName as "K" 
And User enters the emailid as "reshma124@gmail.com"
And User enters the Telephone as "1273456098"
And User enters the RegisterPass as "Resh@123"
And User enters the ConfirmPass as "Resh@123"
And User check the terms and condition
When User clicks continue
Then Registeration success message is displayed