Feature: Login - Verify Login Negative Scenarios

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page
   

    @id:1 @TC-LN-001 @tandini
    Scenario: User cannot login when username and password are empty
        When User fill Username ''
         And User fill Password ''
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User can see error message "Invalid username/password. Please try again."

    @id:2 @TC-LN-002 @tandini
    Scenario: User cannot login when password is empty
        When User fill Username 'admin'
         And User fill Password ''
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User can see error message "Invalid username/password. Please try again."

    @id:3 @TC-LN-003 @tandini
    Scenario: User cannot login when username is empty
        When User fill Username ''
         And User fill Password 'Admin123'
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User can see error message "Invalid username/password. Please try again."

    @id:4 @TC-LN-004 @tandini
    Scenario: User cannot login with invalid username
        When User fill Username 'invalidUser'
         And User fill Password 'Admin123'
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User can see error message "Invalid username/password. Please try again."

    @id:5 @TC-LN-005 @tandini
    Scenario: User cannot login with invalid password
        When User fill Username 'admin'
         And User fill Password 'wrongPass'
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User can see error message "Invalid username/password. Please try again."

    @id:6 @TC-LN-006 @tandini
    Scenario: User cannot login without selecting location
        When User fill Username 'admin'
         And User fill Password 'Admin123'
         And User click Log In button
        Then User can see location error message "You must choose a location!"