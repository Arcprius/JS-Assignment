Q1.js (Prime Sum of Digits):
Approach: This code uses three levels of for loops. The first loop goes from L to R. Inside that, if a number is divisible by K, a second for loop breaks the number down to find the sum of its digits. Finally, a third for loop checks if that sum is a prime number by trying to divide it by other numbers. If it's prime, it adds to the count.
Time Complexity: O((R - L)*sqrt(M)), where M is the sum of digits.

Q2.js (Seed Roller):
Approach: This script uses a for loop that runs exactly 3 times. Every time it runs, it checks if the number N is even or odd and changes it based on a math formula. After each change, it checks if the new number has three digits and if the middle digit (the tens place) is the same as the seed.
Time Complexity: O(1)

Q3.js (Mirror Number Search):
Approach: This uses a for loop to test numbers starting from 0 up to 100,000. Inside, it uses another for loop to reverse the digits of the sum of a and x. It then checks if the original input joined with the current loop number matches this reversed version and if the sum is divisible by K.
Time Complexity: O(W* D), where W is the search limit (100,000) and D is the number of digits.

Q4.js (Fare Calculator):
Approach: This function calculates a travel bill using if statements. It starts with a base price and adds extra money if the trip is long or if the user is late. It also adjusts the final amount using a "seed" value and rounds the total to the nearest 5.
Time Complexity: O(1) 

Q5.js (Skip Sum):
Approach: This uses a for loop to add up numbers starting from 1. It uses an if condition with continue to skip numbers that are divisible by b+2. The loop keeps running and adding to the sum until the total reaches the value of a, at which point it stops using break.
Time Complexity: O(N)

Q6.js (Judge Scoring):
Approach: This script calculates a final score based on correct, half-correct, and wrong answers. It uses a basic math formula and an if check to take away 10 points if too many questions were answered. It then uses an if-else block to show if the student passed or failed.
Time Complexity: O(1)
