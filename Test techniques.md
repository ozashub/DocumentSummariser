## **Lesson Starter**

![logo: Logo of downward arrow](page_1_image_5_v2.jpg)

UNIT 13: Software Testing

![icon: Icon of downward arrow](page_1_image_4_v2.jpg)

![logo: Logo of Moodle](page_1_image_3_v2.jpg)

![icon: Icon of Moodle](page_1_image_6_v2.jpg)

![icon: Icon of downward arrow](page_1_image_1_v2.jpg)

**Learning Aim B: Carry out a range of testing methodologies on a software product to meet a client’s needs** ✎

![icon: Icon of downward arrow](page_1_image_2_v2.jpg)

Lesson Starter - 10/12/2026 ✎
## Lesson Objectives

* Define unit testing and Assurance testing
* Explain the difference between positive and negative testing, with examples.
* Apply boundary value testing to design test cases at the minimum and maximum of an input range.
* Use equivalence partitioning to group inputs and choose one representative test value from each group.
## **What is Unit Testing?**

It is a type of software testing where individual parts of a program are tested separately to check whether they work correctly.

Unit testing means testing a small part of a program on its own before testing the complete software.
# **What is a Unit?**

A unit is the smallest individual part of a program that can be tested independently.

* A unit could be:
  * A function: A piece of code that performs a specific task.
  * A method: A function belonging to a class.
  * A module: A section of a program containing related code.
## **Example: Online Shopping Application**

* Imagine you are developing an online shopping application.
* The application contains different functions:

<table><thead><tr><th>Unit</th><th>What does it do?</th><th>Unit testing</th></tr></thead><tbody><tr><td>Login function</td><td>Checks username and password</td><td>Test whether correct login details are accepted.</td></tr><tr><td>Calculate total function</td><td>Calculates the total price</td><td>Test whether £10 + £20 = £30.</td></tr><tr><td>Discount function</td><td>Applies a discount</td><td>Test whether a 10% discount on £100 gives £90.</td></tr><tr><td>Delivery charge function</td><td>Calculates delivery costs</td><td>Test whether the correct delivery charge is calculated.</td></tr></tbody></table>

**Each function can be considered a unit.**

During unit testing, the developer tests each function separately to check whether it produces the expected result.

You can test each of this function in several different ways by providing different inputs and checking the expected results.
# 1. Different Test Cases for a Login Function

## **Assume the system has the following registered user:**

* **Username: student123**
* **Password: College\@123**

<table>
  <thead>
    <tr>
      <th>Test scenario</th>
      <th>Username entered</th>
      <th>Password entered</th>
      <th>Expected result</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Correct username and
password</td>
<td>student123</td>
<td>College@123</td>
<td>Login successful</td>
    </tr>
<tr>
      <td>Correct username, incorrect
password</td>
<td>student123</td>
<td>Wrong123</td>
<td>Login unsuccessful</td>
    </tr>
<tr>
      <td>Incorrect username, correct
password</td>
<td>student456</td>
<td>College@123</td>
<td>Login unsuccessful</td>
    </tr>
<tr>
      <td>Both username and
password incorrect</td>
<td>wronguser</td>
<td>Wrong123</td>
<td>Login unsuccessful</td>
    </tr>
<tr>
      <td>Empty username</td>
<td>(blank)</td>
<td>College@123</td>
<td>Login unsuccessful</td>
    </tr>
<tr>
      <td>Empty password</td>
<td>student123</td>
<td>(blank)</td>
<td>Login unsuccessful</td>
    </tr>
<tr>
      <td>Both fields empty</td>
<td>(blank)</td>
<td>(blank)</td>
<td>Login unsuccessful</td>
    </tr>
  </tbody>
</table>

## **A. Positive Testing**

**Purpose:** Check whether the function works correctly when valid information is entered.

* Example:
  * ✓ Enter the correct username.
  * ✓ Enter the correct password.
  * ✓ Expected result: Login successful.

Positive testing does not simply mean testing whether the login works. It means testing how the function behaves when valid inputs are provided.
## **B. Negative Testing**

**Purpose:** Check whether the function correctly handles invalid information.

* Example:
  * ✓ Enter the correct username.
  * ✓ Enter an incorrect password.
  * ✓ Expected result: Login unsuccessful.

* Imagine a college has developed a login system. The registered student has the following details:
  * ✓ Username: student123
  * ✓ Password: College\@123

* The developer wants to check whether the login function correctly rejects invalid login attempts.

<table><thead><tr><th>Test No.</th><th>Test scenario</th><th>Username entered</th><th>Password entered</th><th>Expected result</th></tr></thead><tbody><tr><td>1</td><td>Correct username, incorrect password</td><td>student123</td><td>Wrong123</td><td>Login unsuccessful</td></tr><tr><td>2</td><td>Incorrect username, correct password</td><td>student456</td><td>College@123</td><td>Login unsuccessful</td></tr></tbody></table>

## Positive vs Negative Testing

* Positive testing: Correct inputs → Expected successful result.
* Negative testing: Incorrect inputs → Expected rejection or error handling.

Both are important because a login function must allow authorised users to log in and reject unauthorised attempts.

Negative testing does not mean the test should fail.

For example:

* [x] Incorrect password → Login rejected → Test PASSED
* [x] Incorrect password → Login successful → Test FAILED
# **C. Boundary Value Testing**

**Purpose:** Check how the function behaves at the minimum and maximum allowed input lengths.

Suppose the username must contain between 5 and 20 characters.

<table><thead><tr><th>Username length</th><th>Expected result</th></tr></thead><tbody><tr><td>4 characters</td><td>Rejected</td></tr><tr><td>5 characters</td><td>Accepted as a valid length</td></tr><tr><td>6 characters</td><td>Accepted as a valid length</td></tr><tr><td>19 characters</td><td>Accepted as a valid length</td></tr><tr><td>20 characters</td><td>Accepted as a valid length</td></tr><tr><td>21 characters</td><td>Rejected</td></tr></tbody></table>

The tester needs to check whether the login function correctly accepts or rejects usernames based on their length.

**Important:** A valid username length does not automatically mean a successful login. The username and password must still match a registered account.
## **D. Equivalence Partitioning**

* This is a software testing technique where input data is divided into different groups (partitions) that are expected to behave in the same way.

* Instead of testing every possible input, we select one representative value from each group and test it.

* Imagine a college has developed a login system. The system has the following requirements:
  * ✓ Username must contain 5–20 characters.
  * ✓ Password must be correct.
  * ✓ Only registered users can log in.

### **Step 1: Divide the Inputs into Groups**

For the username length, we can create three groups:

<table><thead><tr><th>Partition</th><th>Username length</th><th>Valid or Invalid?</th><th>Example</th></tr></thead><tbody><tr><td>Group 1</td><td>Less than 5 characters</td><td>Invalid</td><td>abc</td></tr><tr><td>Group 2</td><td>Between 5 and 20 characters</td><td>Valid</td><td>student123</td></tr><tr><td>Group 3</td><td>More than 20 characters</td><td>Invalid</td><td>abcdefghijklmnopqrstuvwxyz</td></tr></tbody></table>

## **D. Equivalence Partitioning**

### **Step 2: Select One Value from Each Group**

Instead of testing every possible username length, select one example from each group.

<table><thead><tr><th>Test No.</th><th>Test input (Username)</th><th>Partition</th><th>Expected result</th></tr></thead><tbody><tr><td>1</td><td>abc</td><td>Invalid partition (less than 5 characters)</td><td>Username rejected</td></tr><tr><td>2</td><td>student123</td><td>Valid partition (5–20 characters)</td><td>Username accepted as valid length</td></tr><tr><td>3</td><td>abcdefghijklmnopq rstuvwxyz</td><td>Invalid partition (more than 20 characters)</td><td>Username rejected</td></tr></tbody></table>

## **D. Equivalence Partitioning**

### <u>Example 2</u> Testing Passwords

Suppose the login function checks whether the entered password matches the registered user's password.

**Registered details:**
Username: student123
Password: College\@123

We can divide password inputs into different partitions.

<table><thead><tr><th>Partition</th><th>Description</th><th>Example</th><th>Expected result</th></tr></thead><tbody><tr><td>Group 1</td><td>Correct password</td><td>College@123</td><td>Login successful</td></tr><tr><td>Group 2</td><td>Incorrect password</td><td>Wrong123</td><td>Login unsuccessful</td></tr><tr><td>Group 3</td><td>Empty password</td><td>(blank)</td><td>Login unsuccessful</td></tr></tbody></table>

These partitions allow developers to test different categories of password inputs without testing every possible password.
## Why Do We Use Equivalence Partitioning?

* Imagine a system accepts usernames between 5 and 20 characters.

* Without equivalence partitioning, a developer might test usernames containing:

  5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 and 20 characters.

* With equivalence partitioning, the developer could select:
  * ✓ 3 characters: Represents usernames that are too short.
  * ✓ 10 characters: Represents usernames within the allowed length.
  * ✓ 25 characters: Represents usernames that are too long.

* This reduces the number of tests while still checking the main categories of inputs.
## **Difference Between Equivalence Partitioning and Boundary Value Testing**

<table><thead><tr><th>Equivalence Partitioning</th><th>Boundary Value Testing</th></tr></thead><tbody><tr><td>Divides inputs into groups.</td><td>Tests values at and around the limits.</td></tr><tr><td>Selects one representative value from each group.</td><td>Selects values just below, at and just above boundaries.</td></tr><tr><td>Example: Test usernames with 3, 10 and 25 characters.</td><td>Example: Test usernames with 4, 5, 6, 19, 20 and 21 characters.</td></tr><tr><th>Testing technique</th><th>What does it check?</th></tr><tr><td>Positive Testing</td><td>Checks whether the function works with correct inputs.</td></tr><tr><td>Negatuve Testing</td><td>Checks whether the function handles incorrect inputs properly.</td></tr><tr><td>Boundary Value Testing</td><td>Tests values at, just below and just above the allowed limits.</td></tr><tr><td>Equivalence Partitioning</td><td>Divides inputs into groups expected to behave similarly and tests representative values from each group.</td></tr></tbody></table>

**Equivalence Partitioning = Divide inputs into groups and test one example from each group.**

**Boundary Value Testing = Test values at and around the limits.**
## Assurance Testing

* Assurance testing refers to activities used to check that software meets its quality requirements and is suitable for its intended purpose.
* It is usually part of Software Quality Assurance (SQA), which focuses on preventing defects and ensuring that software is developed and tested correctly.

### **Example: Online Shopping Application**

Imagine QuickShop is developing an online shopping application. The company wants to ensure that the application is reliable, secure and works as expected.

<table>
  <thead>
    <tr>
      <th>Area</th>
      <th>What is checked?</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Functionality</td>
<td>Does the software perform the
required tasks?</td>
<td>Check whether customers can log in
successfully.</td>
    </tr>
<tr>
      <td>Accuracy</td>
<td>Does the software produce correct
results?</td>
<td>Check whether a £50 order receives
free delivery.</td>
    </tr>
<tr>
      <td>Security</td>
<td>Is customer information protected?</td>
<td>Check whether incorrect login details
are rejected.</td>
    </tr>
<tr>
      <td>Performance</td>
<td>Does the application respond
quickly?</td>
<td>Check whether product searches
return results within the required
time.</td>
    </tr>
<tr>
      <td>Reliability</td>
<td>Does the software work
consistently?</td>
<td>Check whether the application
continues working after repeated
transactions.</td>
    </tr>
<tr>
      <td>Usability</td>
<td>Is the application easy to use?</td>
<td>Check whether customers can
complete a purchase without
confusion.</td>
    </tr>
  </tbody>
</table>

<table>
  <thead>
    <tr>
      <th>Tes
t
No</th>
      <th>Quality area</th>
      <th>Test Scenario</th>
      <th>Test input/action</th>
      <th>Expected Result</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
<td>Compatibility</td>
<td>Check whether the application
works on different devices</td>
<td>Open the application
on a mobile phone,
tablet and computer</td>
<td>Application displays
and functions correctly</td>
    </tr>
<tr>
      <td>2</td>
<td>Data integrity</td>
<td>Check whether customer
information is saved correctly</td>
<td>Update the delivery
address and save</td>
<td>Correct address is
stored and displayed</td>
    </tr>
<tr>
      <td>3</td>
<td>Error handling</td>
<td>Check how the application
handles missing information</td>
<td>Submit checkout with
an empty required
address field</td>
<td>Clear error message
appears and checkout
is prevented</td>
    </tr>
<tr>
      <td>4</td>
<td>Check whether customers can log
in</td>
<td>Enter a valid username and
password</td>
<td>Customer successfully
logs in</td>
<td></td>
    </tr>
<tr>
      <td>5</td>
<td>Functionality</td>
<td>Check whether customers can
add products to their basket</td>
<td>Select a product and
click Add to Basket</td>
<td>Product appears in the
basket</td>
    </tr>
<tr>
      <td>6</td>
<td>Check whether customers can log
in</td>
<td>Enter a valid username and
password</td>
<td>Customer successfully
logs in</td>
<td></td>
    </tr>
  </tbody>
</table>

## Plenary

![logo: Logo of Moodle](page_20_image_1_v2.jpg)

![logo: Logo of curved arrow pointing down](page_20_image_2_v2.jpg)

Learning Aim B: Carry out a range of testing methodologies on a software product to meet a client’s needs ✎

![icon: Icon of curved arrow pointing down](page_20_image_5_v2.jpg)

![logo: Logo of link](page_20_image_4_v2.jpg)

 Plenary - Quiz ✎


---

## Speaker Notes

Slide 7 Notes: Because the developer provides valid inputs and checks whether the login function produces the expected successful result

Slide 8 Notes: Because the developer provides valid inputs and checks whether the login function produces the expected successful result

Slide 10 Notes: BVT is a software testing technique used to check how a program behaves when inputs are at, just below, and just above the allowed limits

Slide 11 Notes: BVT is a software testing technique used to check how a program behaves when inputs are at, just below, and just above the allowed limits