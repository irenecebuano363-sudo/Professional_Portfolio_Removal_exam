// Problem 1: Valid Parentheses

function isValidParentheses(str) {

    let stack = [];

    let pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (let i = 0; i < str.length; i++) {

        let char = str[i];

        // Opening brackets
        if (char === "(" || char === "{" || char === "[") {

            stack.push(char);

        } else {

            let top = stack.pop();

            // Check if brackets match
            if (top !== pairs[char]) {
                return false;
            }
        }
    }

    // If stack is empty, parentheses are valid
    return stack.length === 0;
}

// Test Cases
console.log(isValidParentheses("()"));
console.log(isValidParentheses("()[]{}"));
console.log(isValidParentheses("(]"));
console.log(isValidParentheses("([)]"));
console.log(isValidParentheses("{[]}"));