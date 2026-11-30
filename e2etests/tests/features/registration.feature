Feature: Verify Registration Page

    @registration
    Scenario: Verify user should able to register successfully
        Given User launch the Juice Shop application
        When user enter login page
        And user click on not yet a customer link
        And user enter valid username and password
        And user select security question
        And user enter answer for security question
        And user click on register button
        # Then Registration Should be successfullll