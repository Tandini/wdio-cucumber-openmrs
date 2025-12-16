Feature: Homepage - Verify Homepage Access and Components

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page
   

    @id:1 @TC-HP-001 @tandini
    Scenario: User can see homepage after successfully login
        When User fill Username 'admin'
         And User fill Password 'Admin123'
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User should be redirected to Homepage
         And User should see header
         And User should see text "Logged in as Super User (admin) at Pharmacy."
         And User should see homepage main menu tiles

    @id:2 @TC-HP-002 @tandini
    Scenario: User cannot access homepage without login
        When User access Homepage URL directly
        Then User should be redirected to Login Page