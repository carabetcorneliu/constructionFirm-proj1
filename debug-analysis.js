// Test your original function
function testOriginalFunction() {
    console.log("=== TESTING ORIGINAL FUNCTION ===");
    
    /**
     * @param {string} s
     * @return {number}
     */
    var lengthOfLongestSubstring = function (s) {
        let maxLen = 0;

        function substractStrings(s) {
            const subStrings = [];
            let tempString = "";

            // auxiliar function to check character duplication
            function checkStringCharacters(stringSegment) {
                for (let i = 0; i < stringSegment.length; i++){
                    for (let j = 0; j < stringSegment.length; j++) {
                        if (j === i) continue;
                        if (stringSegment[j] === stringSegment[i]) return false;
                    }
                }
                return true;
            }

            // 
            for (let i = 0; i < s.length; i++) {
                tempString += s[i];
                if (checkStringCharacters(tempString) === false) {
                    // remove last char that is duplicated
                    const repeatedIndex = tempString.length;
                    const stringToAttach = tempString.slice(0, repeatedIndex - 1);
                    subStrings.push(stringToAttach);
                    tempString = s[i]; // Reset to current character
                }
            }
            
            // Add the last substring if it's valid
            if (tempString.length > 0) {
                subStrings.push(tempString);
            }
        
            return subStrings;
        }

        let substractedStrings = substractStrings(s);
        console.log("Extracted substrings:", substractedStrings);
        
        substractedStrings.forEach((element) => {
            if (element.length > maxLen) {
                maxLen = element.length;
            }
        });
        
        return maxLen;
    };
    
    // Test cases
    const testCases = [
        "abcabcbb",  // Expected: 3 ("abc")
        "bbbbb",     // Expected: 1 ("b")
        "pwwkew",    // Expected: 3 ("wke")
        "aab",       // Expected: 2 ("ab")
        "dvdf",      // Expected: 3 ("vdf")
        ""           // Expected: 0
    ];
    
    testCases.forEach(test => {
        console.log(`Input: "${test}"`);
        console.log(`Output: ${lengthOfLongestSubstring(test)}`);
        console.log("---");
    });
}

// Identify issues in the original code
function identifyIssues() {
    console.log("\n=== ISSUES IDENTIFIED ===");
    console.log("1. Inefficient duplicate checking - O(n²) nested loops");
    console.log("2. When duplicate found, tempString reset to empty instead of starting after first occurrence");
    console.log("3. Missing logic to add the final substring if it has no duplicates");
    console.log("4. Incorrect handling of duplicate characters - should start new substring after first occurrence");
    console.log("5. Function name 'substractStrings' is confusing (should be 'extractSubstrings')");
    console.log("6. The algorithm is inefficient - can be solved in O(n) time with sliding window");
}

// Demonstrate the correct approach
function demonstrateCorrectApproach() {
    console.log("\n=== CORRECT APPROACH: SLIDING WINDOW ===");
    
    /**
     * @param {string} s
     * @return {number}
     */
    var lengthOfLongestSubstring = function(s) {
        // Step-by-step debugging
        console.log(`\nProcessing string: "${s}"`);
        
        let maxLength = 0;
        let start = 0;
        const charMap = new Map();
        
        for (let end = 0; end < s.length; end++) {
            const currentChar = s[end];
            
            console.log(`\nStep ${end+1}: Examining character '${currentChar}' at index ${end}`);
            console.log(`Current window: "${s.substring(start, end)}"`);
            
            // If character exists in current window, move start pointer
            if (charMap.has(currentChar) && charMap.get(currentChar) >= start) {
                const oldStart = start;
                start = charMap.get(currentChar) + 1;
                console.log(`Duplicate found! '${currentChar}' already at index ${charMap.get(currentChar)}`);
                console.log(`Moving start pointer: ${oldStart} → ${start}`);
            } else {
                console.log(`New character '${currentChar}' added to window`);
            }
            
            // Update character position
            charMap.set(currentChar, end);
            
            // Update max length
            const currentLength = end - start + 1;
            if (currentLength > maxLength) {
                maxLength = currentLength;
                console.log(`New max length: ${maxLength}, substring: "${s.substring(start, end+1)}"`);
            }
            
            console.log(`Current window: "${s.substring(start, end+1)}", length: ${currentLength}`);
        }
        
        return maxLength;
    };
    
    // Test cases
    const testCases = [
        "abcabcbb",  // Expected: 3 ("abc")
        "bbbbb",     // Expected: 1 ("b")
        "pwwkew",    // Expected: 3 ("wke")
        "aab",       // Expected: 2 ("ab")
        "dvdf",      // Expected: 3 ("vdf")
        ""           // Expected: 0
    ];
    
    testCases.forEach(test => {
        console.log(`\n=== Testing: "${test}" ===`);
        console.log(`Result: ${lengthOfLongestSubstring(test)}`);
    });
}

// Run the analysis
console.log("DEBUGGING: Length of Longest Substring Without Repeating Characters\n");
testOriginalFunction();
identifyIssues();
demonstrateCorrectApproach();

// Provide the optimized solution
console.log("\n=== OPTIMIZED SOLUTION ===");
console.log(`
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let maxLength = 0;
    let start = 0;
    const charMap = new Map();
    
    for (let end = 0; end < s.length; end++) {
        const currentChar = s[end];
        
        // If character exists in current window, move start pointer
        if (charMap.has(currentChar) && charMap.get(currentChar) >= start) {
            start = charMap.get(currentChar) + 1;
        }
        
        // Update character position
        charMap.set(currentChar, end);
        
        // Update max length
        maxLength = Math.max(maxLength, end - start + 1);
    }
    
    return maxLength;
};
`);
