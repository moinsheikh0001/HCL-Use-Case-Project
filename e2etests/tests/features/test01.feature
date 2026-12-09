Feature: Test HomePage

    Scenario: Test Home Page Application
        Given User is on main page
        When user enter login page
        And user enter valid username and password for login
        And Click on login button
        Then Login Should be successful

