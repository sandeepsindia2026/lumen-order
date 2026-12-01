# This python program is used to add two numbers and print the result.

num1 = float(input("Enter the first number: "))
num2 = float(input("Enter the second number: "))

def add_numbers(num1, num2):
    """This function takes two numbers as input and returns their sum."""
    return num1 + num2

# Call the function and print the result
result = add_numbers(num1, num2)
print(f"The sum of {num1} and {num2} is: {result}")