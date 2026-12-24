export const PROBLEMS_DATA = [
  {
    "id": "two-sum",
    "title": "1. Two Sum",
    "difficulty": "Easy",
    "category": "Array",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "acceptance": "52.4%",
    "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            2,
            7,
            11,
            15
          ],
          "target": 9
        },
        "expectedOutput": "[0, 1]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            3,
            2,
            4
          ],
          "target": 6
        },
        "expectedOutput": "[1, 2]"
      },
      {
        "id": 3,
        "name": "Edge Case (Duplicates)",
        "input": {
          "nums": [
            3,
            3
          ],
          "target": 6
        },
        "expectedOutput": "[0, 1]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write solution here\n        return new int[]{};\n    }\n}",
      "python": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write solution here\n        pass",
      "javascript": "var twoSum = function(nums, target) {\n    // Write solution here\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        return {};\n    }\n};",
      "typescript": "function twoSum(nums: number[], target: number): number[] {\n    return [];\n};",
      "c": "int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    *returnSize = 2;\n    int* result = (int*)malloc(2 * sizeof(int));\n    return result;\n}",
      "go": "func twoSum(nums []int, target int) []int {\n    return []int{}\n}",
      "rust": "impl Solution {\n    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {\n        vec![]\n    }\n}",
      "ruby": "def two_sum(nums, target)\n    []\nend",
      "php": "class Solution {\n    function twoSum($nums, $target) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Use a Hash Map to store complement `target - nums[i]` alongside its array index. O(N) time."
  },
  {
    "id": "contains-duplicate",
    "title": "2. Contains Duplicate",
    "difficulty": "Easy",
    "category": "Array",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "acceptance": "61.2%",
    "description": "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            1,
            2,
            3,
            1
          ]
        },
        "expectedOutput": "true"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            1,
            2,
            3,
            4
          ]
        },
        "expectedOutput": "false"
      },
      {
        "id": 3,
        "name": "Edge Case",
        "input": {
          "nums": [
            1,
            1,
            1,
            3,
            3,
            4,
            3,
            2,
            4,
            2
          ]
        },
        "expectedOutput": "true"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        return false;\n    }\n}",
      "python": "class Solution:\n    def containsDuplicate(self, nums: list[int]) -> bool:\n        return False",
      "javascript": "var containsDuplicate = function(nums) {\n    return false;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    bool containsDuplicate(std::vector<int>& nums) {\n        return false;\n    }\n};",
      "typescript": "function containsDuplicate(nums: number[]): boolean {\n    return false;\n};",
      "c": "bool containsDuplicate(int* nums, int numsSize) {\n    return false;\n}",
      "go": "func containsDuplicate(nums []int) bool {\n    return false\n}",
      "rust": "impl Solution {\n    pub fn contains_duplicate(nums: Vec<i32>) -> bool {\n        false\n    }\n}",
      "ruby": "def contains_duplicate(nums)\n    false\nend",
      "php": "class Solution {\n    function containsDuplicate($nums) {\n        return false;\n    }\n}"
    },
    "solutionHint": "Use a HashSet to track seen numbers in O(N) time or sort the array in O(N log N) time."
  },
  {
    "id": "valid-anagram",
    "title": "3. Valid Anagram",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Hash Table",
      "Sorting"
    ],
    "acceptance": "63.7%",
    "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "s": "anagram",
          "t": "nagaram"
        },
        "expectedOutput": "true"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "s": "rat",
          "t": "car"
        },
        "expectedOutput": "false"
      }
    ],
    "constraints": [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s and t consist of lowercase English letters."
    ],
    "starterCodes": {
      "python": "class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        return False",
      "javascript": "var isAnagram = function(s, t) {\n    return false;\n};",
      "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        return false;\n    }\n}",
      "cpp": "#include <string>\nclass Solution {\npublic:\n    bool isAnagram(std::string s, std::string t) {\n        return false;\n    }\n};",
      "typescript": "function isAnagram(s: string, t: string): boolean {\n    return false;\n};",
      "c": "bool isAnagram(char* s, char* t) {\n    return false;\n}",
      "go": "func isAnagram(s string, t string) bool {\n    return false\n}",
      "rust": "impl Solution {\n    pub fn is_anagram(s: String, t: String) -> bool {\n        false\n    }\n}",
      "ruby": "def is_anagram(s, t)\n    false\nend",
      "php": "class Solution {\n    function isAnagram($s, $t) {\n        return false;\n    }\n}"
    },
    "solutionHint": "Count character frequencies using a HashMap or array of size 26. O(N) time."
  },
  {
    "id": "group-anagrams",
    "title": "4. Group Anagrams",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Hash Table",
      "String"
    ],
    "acceptance": "67.8%",
    "description": "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "strs": [
            "eat",
            "tea",
            "tan",
            "ate",
            "nat",
            "bat"
          ]
        },
        "expectedOutput": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "strs": [
            ""
          ]
        },
        "expectedOutput": "[[\"\"]]"
      }
    ],
    "constraints": [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:\n        return []",
      "javascript": "var groupAnagrams = function(strs) {\n    return [];\n};",
      "java": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}",
      "cpp": "#include <vector>\n#include <string>\nclass Solution {\npublic:\n    std::vector<std::vector<std::string>> groupAnagrams(std::vector<std::string>& strs) {\n        return {};\n    }\n};",
      "typescript": "function groupAnagrams(strs: string[]): string[][] {\n    return [];\n};",
      "c": "char*** groupAnagrams(char** strs, int strsSize, int* returnSize, int** returnColumnSizes) {\n    return NULL;\n}",
      "go": "func groupAnagrams(strs []string) [][]string {\n    return [][]string{}\n}",
      "rust": "impl Solution {\n    pub fn group_anagrams(strs: Vec<String>) -> Vec<Vec<String>> {\n        vec![]\n    }\n}",
      "ruby": "def group_anagrams(strs)\n    []\nend",
      "php": "class Solution {\n    function groupAnagrams($strs) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Use sorted string as hash map key or a 26-element character count tuple as map key. O(N * K log K) time."
  },
  {
    "id": "top-k-frequent-elements",
    "title": "5. Top K Frequent Elements",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Hash Table",
      "Heap",
      "Bucket Sort"
    ],
    "acceptance": "62.9%",
    "description": "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            1,
            1,
            1,
            2,
            2,
            3
          ],
          "k": 2
        },
        "expectedOutput": "[1, 2]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            1
          ],
          "k": 1
        },
        "expectedOutput": "[1]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "k is in the range [1, the number of unique elements in the array]."
    ],
    "starterCodes": {
      "python": "class Solution:\n    def topKFrequent(self, nums: list[int], k: int) -> list[int]:\n        return []",
      "javascript": "var topKFrequent = function(nums, k) {\n    return [];\n};",
      "java": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        return new int[]{};\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    std::vector<int> topKFrequent(std::vector<int>& nums, int k) {\n        return {};\n    }\n};",
      "typescript": "function topKFrequent(nums: number[], k: number): number[] {\n    return [];\n};",
      "c": "int* topKFrequent(int* nums, int numsSize, int k, int* returnSize) {\n    return NULL;\n}",
      "go": "func topKFrequent(nums []int, k int) []int {\n    return []int{}\n}",
      "rust": "impl Solution {\n    pub fn top_k_frequent(nums: Vec<i32>, k: i32) -> Vec<i32> {\n        vec![]\n    }\n}",
      "ruby": "def top_k_frequent(nums, k)\n    []\nend",
      "php": "class Solution {\n    function topKFrequent($nums, $k) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Use Bucket Sort or a Min-Heap of size K based on frequency. O(N) time."
  },
  {
    "id": "product-of-array-except-self",
    "title": "6. Product of Array Except Self",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "acceptance": "65.3%",
    "description": "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            1,
            2,
            3,
            4
          ]
        },
        "expectedOutput": "[24, 12, 8, 6]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            -1,
            1,
            0,
            -3,
            3
          ]
        },
        "expectedOutput": "[0, 0, 9, 0, 0]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def productExceptSelf(self, nums: list[int]) -> list[int]:\n        return []",
      "javascript": "var productExceptSelf = function(nums) {\n    return [];\n};",
      "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        return new int[]{};\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    std::vector<int> productExceptSelf(std::vector<int>& nums) {\n        return {};\n    }\n};",
      "typescript": "function productExceptSelf(nums: number[]): number[] {\n    return [];\n};",
      "c": "int* productExceptSelf(int* nums, int numsSize, int* returnSize) {\n    return NULL;\n}",
      "go": "func productExceptSelf(nums []int) []int {\n    return []int{}\n}",
      "rust": "impl Solution {\n    pub fn product_except_self(nums: Vec<i32>) -> Vec<i32> {\n        vec![]\n    }\n}",
      "ruby": "def product_except_self(nums)\n    []\nend",
      "php": "class Solution {\n    function productExceptSelf($nums) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Calculate prefix products from left to right, then multiply suffix products from right to left. O(N) time."
  },
  {
    "id": "longest-consecutive-sequence",
    "title": "7. Longest Consecutive Sequence",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Hash Table",
      "Union Find"
    ],
    "acceptance": "47.5%",
    "description": "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            100,
            4,
            200,
            1,
            3,
            2
          ]
        },
        "expectedOutput": "4"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            0,
            3,
            7,
            2,
            5,
            8,
            4,
            6,
            0,
            1
          ]
        },
        "expectedOutput": "9"
      }
    ],
    "constraints": [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def longestConsecutive(self, nums: list[int]) -> int:\n        return 0",
      "javascript": "var longestConsecutive = function(nums) {\n    return 0;\n};",
      "java": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        return 0;\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int longestConsecutive(std::vector<int>& nums) {\n        return 0;\n    }\n};",
      "typescript": "function longestConsecutive(nums: number[]): number {\n    return 0;\n};",
      "c": "int longestConsecutive(int* nums, int numsSize) {\n    return 0;\n}",
      "go": "func longestConsecutive(nums []int) int {\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn longest_consecutive(nums: Vec<i32>) -> i32 {\n        0\n    }\n}",
      "ruby": "def longest_consecutive(nums)\n    0\nend",
      "php": "class Solution {\n    function longestConsecutive($nums) {\n        return 0;\n    }\n}"
    },
    "solutionHint": "Store numbers in a Set. Only start counting sequence lengths if `num - 1` is NOT in the Set. O(N) time."
  },
  {
    "id": "best-time-to-buy-and-sell-stock",
    "title": "8. Best Time to Buy and Sell Stock",
    "difficulty": "Easy",
    "category": "Array",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "acceptance": "54.1%",
    "description": "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day. Return the maximum profit.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "prices": [
            7,
            1,
            5,
            3,
            6,
            4
          ]
        },
        "expectedOutput": "5"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "prices": [
            7,
            6,
            4,
            3,
            1
          ]
        },
        "expectedOutput": "0"
      }
    ],
    "constraints": [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        return 0",
      "javascript": "var maxProfit = function(prices) {\n    return 0;\n};",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        return 0;\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int maxProfit(std::vector<int>& prices) {\n        return 0;\n    }\n};",
      "typescript": "function maxProfit(prices: number[]): number {\n    return 0;\n};",
      "c": "int maxProfit(int* prices, int pricesSize) {\n    return 0;\n}",
      "go": "func maxProfit(prices []int) int {\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn max_profit(prices: Vec<i32>) -> i32 {\n        0\n    }\n}",
      "ruby": "def max_profit(prices)\n    0\nend",
      "php": "class Solution {\n    function maxProfit($prices) {\n        return 0;\n    }\n}"
    },
    "solutionHint": "Track the minimum price seen so far and calculate max profit `prices[i] - minPrice`. O(N) time."
  },
  {
    "id": "valid-palindrome",
    "title": "9. Valid Palindrome",
    "difficulty": "Easy",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "String"
    ],
    "acceptance": "46.2%",
    "description": "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "s": "A man, a plan, a canal: Panama"
        },
        "expectedOutput": "true"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "s": "race a car"
        },
        "expectedOutput": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 2 * 10^5",
      "s consists of printable ASCII characters."
    ],
    "starterCodes": {
      "python": "class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        return False",
      "javascript": "var isPalindrome = function(s) {\n    return false;\n};",
      "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        return false;\n    }\n}",
      "cpp": "#include <string>\nclass Solution {\npublic:\n    bool isPalindrome(std::string s) {\n        return false;\n    }\n};",
      "typescript": "function isPalindrome(s: string): boolean {\n    return false;\n};",
      "c": "bool isPalindrome(char* s) {\n    return false;\n}",
      "go": "func isPalindrome(s string) bool {\n    return false\n}",
      "rust": "impl Solution {\n    pub fn is_palindrome(s: String) -> bool {\n        false\n    }\n}",
      "ruby": "def is_palindrome(s)\n    false\nend",
      "php": "class Solution {\n    function isPalindrome($s) {\n        return false;\n    }\n}"
    },
    "solutionHint": "Use two pointers starting at both ends, skipping non-alphanumeric characters. O(N) time."
  },
  {
    "id": "3sum",
    "title": "10. 3Sum",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Array",
      "Two Pointers",
      "Sorting"
    ],
    "acceptance": "33.8%",
    "description": "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            -1,
            0,
            1,
            2,
            -1,
            -4
          ]
        },
        "expectedOutput": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            0,
            1,
            1
          ]
        },
        "expectedOutput": "[]"
      }
    ],
    "constraints": [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        return []",
      "javascript": "var threeSum = function(nums) {\n    return [];\n};",
      "java": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        return new ArrayList<>();\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    std::vector<std::vector<int>> threeSum(std::vector<int>& nums) {\n        return {};\n    }\n};",
      "typescript": "function threeSum(nums: number[]): number[][] {\n    return [];\n};",
      "c": "int** threeSum(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {\n    return NULL;\n}",
      "go": "func threeSum(nums []int) [][]int {\n    return [][]int{}\n}",
      "rust": "impl Solution {\n    pub fn three_sum(nums: Vec<i32>) -> Vec<Vec<i32>> {\n        vec![]\n    }\n}",
      "ruby": "def three_sum(nums)\n    []\nend",
      "php": "class Solution {\n    function threeSum($nums) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Sort array first. Iterate `i`, then use two pointers `left` and `right` for the remaining target `-nums[i]`. O(N^2) time."
  },
  {
    "id": "container-with-most-water",
    "title": "11. Container With Most Water",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Array",
      "Two Pointers",
      "Greedy"
    ],
    "acceptance": "54.8%",
    "description": "Given an integer array `height` of length `n`, find two lines that together with the x-axis form a container, such that the container contains the most water.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "height": [
            1,
            8,
            6,
            2,
            5,
            4,
            8,
            3,
            7
          ]
        },
        "expectedOutput": "49"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "height": [
            1,
            1
          ]
        },
        "expectedOutput": "1"
      }
    ],
    "constraints": [
      "2 <= height.length <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def maxArea(self, height: list[int]) -> int:\n        return 0",
      "javascript": "var maxArea = function(height) {\n    return 0;\n};",
      "java": "class Solution {\n    public int maxArea(int[] height) {\n        return 0;\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int maxArea(std::vector<int>& height) {\n        return 0;\n    }\n};",
      "typescript": "function maxArea(height: number[]): number {\n    return 0;\n};",
      "c": "int maxArea(int* height, int heightSize) {\n    return 0;\n}",
      "go": "func maxArea(height []int) int {\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn max_area(height: Vec<i32>) -> i32 {\n        0\n    }\n}",
      "ruby": "def max_area(height)\n    0\nend",
      "php": "class Solution {\n    function maxArea($height) {\n        return 0;\n    }\n}"
    },
    "solutionHint": "Use two pointers at start and end. Calculate area `min(h[l], h[r]) * (r - l)`. Move pointer with smaller height. O(N) time."
  },
  {
    "id": "sliding-window-maximum",
    "title": "12. Sliding Window Maximum",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "tags": [
      "Array",
      "Queue",
      "Sliding Window",
      "Monotonic Queue"
    ],
    "acceptance": "46.5%",
    "description": "You are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            1,
            3,
            -1,
            -3,
            5,
            3,
            6,
            7
          ],
          "k": 3
        },
        "expectedOutput": "[3,3,5,5,6,7]"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            1
          ],
          "k": 1
        },
        "expectedOutput": "[1]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:\n        return []",
      "javascript": "var maxSlidingWindow = function(nums, k) {\n    return [];\n};",
      "java": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        return new int[]{};\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    std::vector<int> maxSlidingWindow(std::vector<int>& nums, int k) {\n        return {};\n    }\n};",
      "typescript": "function maxSlidingWindow(nums: number[], k: number): number[] {\n    return [];\n};",
      "c": "int* maxSlidingWindow(int* nums, int numsSize, int k, int* returnSize) {\n    return NULL;\n}",
      "go": "func maxSlidingWindow(nums []int) []int {\n    return []int{}\n}",
      "rust": "impl Solution {\n    pub fn max_sliding_window(nums: Vec<i32>, k: i32) -> Vec<i32> {\n        vec![]\n    }\n}",
      "ruby": "def max_sliding_window(nums, k)\n    []\nend",
      "php": "class Solution {\n    function maxSlidingWindow($nums, $k) {\n        return [];\n    }\n}"
    },
    "solutionHint": "Use a Monotonic Deque to store indices of elements in decreasing order. O(N) time."
  },
  {
    "id": "valid-parentheses",
    "title": "13. Valid Parentheses",
    "difficulty": "Easy",
    "category": "Stack",
    "tags": [
      "String",
      "Stack"
    ],
    "acceptance": "40.2%",
    "description": "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "s": "()"
        },
        "expectedOutput": "true"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "s": "()[]{}"
        },
        "expectedOutput": "true"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def isValid(self, s: str) -> bool:\n        return False",
      "javascript": "var isValid = function(s) {\n    return false;\n};",
      "java": "class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}",
      "cpp": "#include <string>\nclass Solution {\npublic:\n    bool isValid(std::string s) {\n        return false;\n    }\n};",
      "typescript": "function isValid(s: string): boolean {\n    return false;\n};",
      "c": "bool isValid(char* s) {\n    return false;\n}",
      "go": "func isValid(s string) bool {\n    return false\n}",
      "rust": "impl Solution {\n    pub fn is_valid(s: String) -> bool {\n        false\n    }\n}",
      "ruby": "def is_valid(s)\n    false\nend",
      "php": "class Solution {\n    function isValid($s) {\n        return false;\n    }\n}"
    },
    "solutionHint": "Use a Stack data structure to match closing brackets with top opening brackets. O(N) time."
  },
  {
    "id": "binary-search",
    "title": "14. Binary Search",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "acceptance": "56.8%",
    "description": "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            -1,
            0,
            3,
            5,
            9,
            12
          ],
          "target": 9
        },
        "expectedOutput": "4"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            -1,
            0,
            3,
            5,
            9,
            12
          ],
          "target": 2
        },
        "expectedOutput": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        return -1",
      "javascript": "var search = function(nums, target) {\n    return -1;\n};",
      "java": "class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int search(std::vector<int>& nums, int target) {\n        return -1;\n    }\n};",
      "typescript": "function search(nums: number[], target: number): number {\n    return -1;\n};",
      "c": "int search(int* nums, int numsSize, int target) {\n    return -1;\n}",
      "go": "func search(nums []int, target int) int {\n    return -1\n}",
      "rust": "impl Solution {\n    pub fn search(nums: Vec<i32>, target: i32) -> i32 {\n        -1\n    }\n}",
      "ruby": "def search(nums, target)\n    -1\nend",
      "php": "class Solution {\n    function search($nums, $target) {\n        return -1;\n    }\n}"
    },
    "solutionHint": "Maintain left and right pointers. Calculate mid = left + (right - left) / 2. O(log N) time."
  },
  {
    "id": "climbing-stairs",
    "title": "15. Climbing Stairs",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Math",
      "Dynamic Programming"
    ],
    "acceptance": "52.4%",
    "description": "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "n": 2
        },
        "expectedOutput": "2"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "n": 3
        },
        "expectedOutput": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "starterCodes": {
      "python": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        return 0",
      "javascript": "var climbStairs = function(n) {\n    return 0;\n};",
      "java": "class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n        return 0;\n    }\n};",
      "typescript": "function climbStairs(n: number): number {\n    return 0;\n};",
      "c": "int climbStairs(int n) {\n    return 0;\n}",
      "go": "func climbStairs(n int) int {\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn climb_stairs(n: i32) -> i32 {\n        0\n    }\n}",
      "ruby": "def climb_stairs(n)\n    0\nend",
      "php": "class Solution {\n    function climbStairs($n) {\n        return 0;\n    }\n}"
    },
    "solutionHint": "Fibonacci pattern: `dp[i] = dp[i-1] + dp[i-2]`. Space optimized using two variables. O(N) time."
  },
  {
    "id": "problem-16",
    "title": "16. Problem 16 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "62.0%",
    "description": "Given input parameters for Problem 16, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            16,
            17,
            18
          ],
          "target": 32
        },
        "expectedOutput": "32"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            21,
            22
          ],
          "target": 48
        },
        "expectedOutput": "48"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-17",
    "title": "17. Problem 17 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "69.0%",
    "description": "Given input parameters for Problem 17, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            17,
            18,
            19
          ],
          "target": 34
        },
        "expectedOutput": "34"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            22,
            23
          ],
          "target": 51
        },
        "expectedOutput": "51"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-18",
    "title": "18. Problem 18 - Graphs Challenge",
    "difficulty": "Hard",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "76.0%",
    "description": "Given input parameters for Problem 18, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            18,
            19,
            20
          ],
          "target": 36
        },
        "expectedOutput": "36"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            23,
            24
          ],
          "target": 54
        },
        "expectedOutput": "54"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-19",
    "title": "19. Problem 19 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "83.0%",
    "description": "Given input parameters for Problem 19, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            19,
            20,
            21
          ],
          "target": 38
        },
        "expectedOutput": "38"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            24,
            25
          ],
          "target": 57
        },
        "expectedOutput": "57"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-20",
    "title": "20. Problem 20 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "45.0%",
    "description": "Given input parameters for Problem 20, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            20,
            21,
            22
          ],
          "target": 40
        },
        "expectedOutput": "40"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            25,
            26
          ],
          "target": 60
        },
        "expectedOutput": "60"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-21",
    "title": "21. Problem 21 - String Challenge",
    "difficulty": "Hard",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "52.0%",
    "description": "Given input parameters for Problem 21, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            21,
            22,
            23
          ],
          "target": 42
        },
        "expectedOutput": "42"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            26,
            27
          ],
          "target": 63
        },
        "expectedOutput": "63"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-22",
    "title": "22. Problem 22 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "59.0%",
    "description": "Given input parameters for Problem 22, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            22,
            23,
            24
          ],
          "target": 44
        },
        "expectedOutput": "44"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            27,
            28
          ],
          "target": 66
        },
        "expectedOutput": "66"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-23",
    "title": "23. Problem 23 - Sliding Window Challenge",
    "difficulty": "Easy",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "66.0%",
    "description": "Given input parameters for Problem 23, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            23,
            24,
            25
          ],
          "target": 46
        },
        "expectedOutput": "46"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            28,
            29
          ],
          "target": 69
        },
        "expectedOutput": "69"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-24",
    "title": "24. Problem 24 - Stack Challenge",
    "difficulty": "Hard",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "73.0%",
    "description": "Given input parameters for Problem 24, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            24,
            25,
            26
          ],
          "target": 48
        },
        "expectedOutput": "48"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            29,
            30
          ],
          "target": 72
        },
        "expectedOutput": "72"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-25",
    "title": "25. Problem 25 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "80.0%",
    "description": "Given input parameters for Problem 25, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            25,
            26,
            27
          ],
          "target": 50
        },
        "expectedOutput": "50"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            30,
            31
          ],
          "target": 75
        },
        "expectedOutput": "75"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-26",
    "title": "26. Problem 26 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "42.0%",
    "description": "Given input parameters for Problem 26, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            26,
            27,
            28
          ],
          "target": 52
        },
        "expectedOutput": "52"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            31,
            32
          ],
          "target": 78
        },
        "expectedOutput": "78"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-27",
    "title": "27. Problem 27 - Trees Challenge",
    "difficulty": "Hard",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "49.0%",
    "description": "Given input parameters for Problem 27, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            27,
            28,
            29
          ],
          "target": 54
        },
        "expectedOutput": "54"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            32,
            33
          ],
          "target": 81
        },
        "expectedOutput": "81"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-28",
    "title": "28. Problem 28 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "56.0%",
    "description": "Given input parameters for Problem 28, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            28,
            29,
            30
          ],
          "target": 56
        },
        "expectedOutput": "56"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            33,
            34
          ],
          "target": 84
        },
        "expectedOutput": "84"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-29",
    "title": "29. Problem 29 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "63.0%",
    "description": "Given input parameters for Problem 29, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            29,
            30,
            31
          ],
          "target": 58
        },
        "expectedOutput": "58"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            34,
            35
          ],
          "target": 87
        },
        "expectedOutput": "87"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-30",
    "title": "30. Problem 30 - Array Challenge",
    "difficulty": "Hard",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "70.0%",
    "description": "Given input parameters for Problem 30, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            30,
            31,
            32
          ],
          "target": 60
        },
        "expectedOutput": "60"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            35,
            36
          ],
          "target": 90
        },
        "expectedOutput": "90"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-31",
    "title": "31. Problem 31 - String Challenge",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "77.0%",
    "description": "Given input parameters for Problem 31, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            31,
            32,
            33
          ],
          "target": 62
        },
        "expectedOutput": "62"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            36,
            37
          ],
          "target": 93
        },
        "expectedOutput": "93"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-32",
    "title": "32. Problem 32 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "84.0%",
    "description": "Given input parameters for Problem 32, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            32,
            33,
            34
          ],
          "target": 64
        },
        "expectedOutput": "64"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            37,
            38
          ],
          "target": 96
        },
        "expectedOutput": "96"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-33",
    "title": "33. Problem 33 - Sliding Window Challenge",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "46.0%",
    "description": "Given input parameters for Problem 33, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            33,
            34,
            35
          ],
          "target": 66
        },
        "expectedOutput": "66"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            38,
            39
          ],
          "target": 99
        },
        "expectedOutput": "99"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-34",
    "title": "34. Problem 34 - Stack Challenge",
    "difficulty": "Medium",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "53.0%",
    "description": "Given input parameters for Problem 34, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            34,
            35,
            36
          ],
          "target": 68
        },
        "expectedOutput": "68"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            39,
            40
          ],
          "target": 102
        },
        "expectedOutput": "102"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-35",
    "title": "35. Problem 35 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "60.0%",
    "description": "Given input parameters for Problem 35, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            35,
            36,
            37
          ],
          "target": 70
        },
        "expectedOutput": "70"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            40,
            41
          ],
          "target": 105
        },
        "expectedOutput": "105"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-36",
    "title": "36. Problem 36 - Linked List Challenge",
    "difficulty": "Hard",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "67.0%",
    "description": "Given input parameters for Problem 36, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            36,
            37,
            38
          ],
          "target": 72
        },
        "expectedOutput": "72"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            41,
            42
          ],
          "target": 108
        },
        "expectedOutput": "108"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-37",
    "title": "37. Problem 37 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "74.0%",
    "description": "Given input parameters for Problem 37, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            37,
            38,
            39
          ],
          "target": 74
        },
        "expectedOutput": "74"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            42,
            43
          ],
          "target": 111
        },
        "expectedOutput": "111"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-38",
    "title": "38. Problem 38 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "81.0%",
    "description": "Given input parameters for Problem 38, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            38,
            39,
            40
          ],
          "target": 76
        },
        "expectedOutput": "76"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            43,
            44
          ],
          "target": 114
        },
        "expectedOutput": "114"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-39",
    "title": "39. Problem 39 - Dynamic Programming Challenge",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "43.0%",
    "description": "Given input parameters for Problem 39, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            39,
            40,
            41
          ],
          "target": 78
        },
        "expectedOutput": "78"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            44,
            45
          ],
          "target": 117
        },
        "expectedOutput": "117"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-40",
    "title": "40. Problem 40 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "50.0%",
    "description": "Given input parameters for Problem 40, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            40,
            41,
            42
          ],
          "target": 80
        },
        "expectedOutput": "80"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            45,
            46
          ],
          "target": 120
        },
        "expectedOutput": "120"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-41",
    "title": "41. Problem 41 - String Challenge",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "57.0%",
    "description": "Given input parameters for Problem 41, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            41,
            42,
            43
          ],
          "target": 82
        },
        "expectedOutput": "82"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            46,
            47
          ],
          "target": 123
        },
        "expectedOutput": "123"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-42",
    "title": "42. Problem 42 - Two Pointers Challenge",
    "difficulty": "Hard",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "64.0%",
    "description": "Given input parameters for Problem 42, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            42,
            43,
            44
          ],
          "target": 84
        },
        "expectedOutput": "84"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            47,
            48
          ],
          "target": 126
        },
        "expectedOutput": "126"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-43",
    "title": "43. Problem 43 - Sliding Window Challenge",
    "difficulty": "Easy",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "71.0%",
    "description": "Given input parameters for Problem 43, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            43,
            44,
            45
          ],
          "target": 86
        },
        "expectedOutput": "86"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            48,
            49
          ],
          "target": 129
        },
        "expectedOutput": "129"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-44",
    "title": "44. Problem 44 - Stack Challenge",
    "difficulty": "Medium",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "78.0%",
    "description": "Given input parameters for Problem 44, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            44,
            45,
            46
          ],
          "target": 88
        },
        "expectedOutput": "88"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            49,
            50
          ],
          "target": 132
        },
        "expectedOutput": "132"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-45",
    "title": "45. Problem 45 - Binary Search Challenge",
    "difficulty": "Hard",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "40.0%",
    "description": "Given input parameters for Problem 45, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            45,
            46,
            47
          ],
          "target": 90
        },
        "expectedOutput": "90"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            50,
            51
          ],
          "target": 135
        },
        "expectedOutput": "135"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-46",
    "title": "46. Problem 46 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "47.0%",
    "description": "Given input parameters for Problem 46, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            46,
            47,
            48
          ],
          "target": 92
        },
        "expectedOutput": "92"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            51,
            52
          ],
          "target": 138
        },
        "expectedOutput": "138"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-47",
    "title": "47. Problem 47 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "54.0%",
    "description": "Given input parameters for Problem 47, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            47,
            48,
            49
          ],
          "target": 94
        },
        "expectedOutput": "94"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            52,
            53
          ],
          "target": 141
        },
        "expectedOutput": "141"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-48",
    "title": "48. Problem 48 - Graphs Challenge",
    "difficulty": "Hard",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "61.0%",
    "description": "Given input parameters for Problem 48, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            48,
            49,
            50
          ],
          "target": 96
        },
        "expectedOutput": "96"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            53,
            54
          ],
          "target": 144
        },
        "expectedOutput": "144"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-49",
    "title": "49. Problem 49 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "68.0%",
    "description": "Given input parameters for Problem 49, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            49,
            50,
            51
          ],
          "target": 98
        },
        "expectedOutput": "98"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            54,
            55
          ],
          "target": 147
        },
        "expectedOutput": "147"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-50",
    "title": "50. Problem 50 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "75.0%",
    "description": "Given input parameters for Problem 50, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            50,
            51,
            52
          ],
          "target": 100
        },
        "expectedOutput": "100"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            55,
            56
          ],
          "target": 150
        },
        "expectedOutput": "150"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-51",
    "title": "51. Problem 51 - String Challenge",
    "difficulty": "Hard",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "82.0%",
    "description": "Given input parameters for Problem 51, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            51,
            52,
            53
          ],
          "target": 102
        },
        "expectedOutput": "102"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            56,
            57
          ],
          "target": 153
        },
        "expectedOutput": "153"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-52",
    "title": "52. Problem 52 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "44.0%",
    "description": "Given input parameters for Problem 52, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            52,
            53,
            54
          ],
          "target": 104
        },
        "expectedOutput": "104"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            57,
            58
          ],
          "target": 156
        },
        "expectedOutput": "156"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-53",
    "title": "53. Problem 53 - Sliding Window Challenge",
    "difficulty": "Easy",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "51.0%",
    "description": "Given input parameters for Problem 53, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            53,
            54,
            55
          ],
          "target": 106
        },
        "expectedOutput": "106"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            58,
            59
          ],
          "target": 159
        },
        "expectedOutput": "159"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-54",
    "title": "54. Problem 54 - Stack Challenge",
    "difficulty": "Hard",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "58.0%",
    "description": "Given input parameters for Problem 54, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            54,
            55,
            56
          ],
          "target": 108
        },
        "expectedOutput": "108"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            59,
            60
          ],
          "target": 162
        },
        "expectedOutput": "162"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-55",
    "title": "55. Problem 55 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "65.0%",
    "description": "Given input parameters for Problem 55, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            55,
            56,
            57
          ],
          "target": 110
        },
        "expectedOutput": "110"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            60,
            61
          ],
          "target": 165
        },
        "expectedOutput": "165"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-56",
    "title": "56. Problem 56 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "72.0%",
    "description": "Given input parameters for Problem 56, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            56,
            57,
            58
          ],
          "target": 112
        },
        "expectedOutput": "112"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            61,
            62
          ],
          "target": 168
        },
        "expectedOutput": "168"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-57",
    "title": "57. Problem 57 - Trees Challenge",
    "difficulty": "Hard",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "79.0%",
    "description": "Given input parameters for Problem 57, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            57,
            58,
            59
          ],
          "target": 114
        },
        "expectedOutput": "114"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            62,
            63
          ],
          "target": 171
        },
        "expectedOutput": "171"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-58",
    "title": "58. Problem 58 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "41.0%",
    "description": "Given input parameters for Problem 58, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            58,
            59,
            60
          ],
          "target": 116
        },
        "expectedOutput": "116"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            63,
            64
          ],
          "target": 174
        },
        "expectedOutput": "174"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-59",
    "title": "59. Problem 59 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "48.0%",
    "description": "Given input parameters for Problem 59, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            59,
            60,
            61
          ],
          "target": 118
        },
        "expectedOutput": "118"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            64,
            65
          ],
          "target": 177
        },
        "expectedOutput": "177"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-60",
    "title": "60. Problem 60 - Array Challenge",
    "difficulty": "Hard",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "55.0%",
    "description": "Given input parameters for Problem 60, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            60,
            61,
            62
          ],
          "target": 120
        },
        "expectedOutput": "120"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            65,
            66
          ],
          "target": 180
        },
        "expectedOutput": "180"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-61",
    "title": "61. Problem 61 - String Challenge",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "62.0%",
    "description": "Given input parameters for Problem 61, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            61,
            62,
            63
          ],
          "target": 122
        },
        "expectedOutput": "122"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            66,
            67
          ],
          "target": 183
        },
        "expectedOutput": "183"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-62",
    "title": "62. Problem 62 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "69.0%",
    "description": "Given input parameters for Problem 62, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            62,
            63,
            64
          ],
          "target": 124
        },
        "expectedOutput": "124"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            67,
            68
          ],
          "target": 186
        },
        "expectedOutput": "186"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-63",
    "title": "63. Problem 63 - Sliding Window Challenge",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "76.0%",
    "description": "Given input parameters for Problem 63, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            63,
            64,
            65
          ],
          "target": 126
        },
        "expectedOutput": "126"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            68,
            69
          ],
          "target": 189
        },
        "expectedOutput": "189"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-64",
    "title": "64. Problem 64 - Stack Challenge",
    "difficulty": "Medium",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "83.0%",
    "description": "Given input parameters for Problem 64, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            64,
            65,
            66
          ],
          "target": 128
        },
        "expectedOutput": "128"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            69,
            70
          ],
          "target": 192
        },
        "expectedOutput": "192"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-65",
    "title": "65. Problem 65 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "45.0%",
    "description": "Given input parameters for Problem 65, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            65,
            66,
            67
          ],
          "target": 130
        },
        "expectedOutput": "130"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            70,
            71
          ],
          "target": 195
        },
        "expectedOutput": "195"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-66",
    "title": "66. Problem 66 - Linked List Challenge",
    "difficulty": "Hard",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "52.0%",
    "description": "Given input parameters for Problem 66, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            66,
            67,
            68
          ],
          "target": 132
        },
        "expectedOutput": "132"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            71,
            72
          ],
          "target": 198
        },
        "expectedOutput": "198"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-67",
    "title": "67. Problem 67 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "59.0%",
    "description": "Given input parameters for Problem 67, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            67,
            68,
            69
          ],
          "target": 134
        },
        "expectedOutput": "134"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            72,
            73
          ],
          "target": 201
        },
        "expectedOutput": "201"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-68",
    "title": "68. Problem 68 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "66.0%",
    "description": "Given input parameters for Problem 68, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            68,
            69,
            70
          ],
          "target": 136
        },
        "expectedOutput": "136"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            73,
            74
          ],
          "target": 204
        },
        "expectedOutput": "204"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-69",
    "title": "69. Problem 69 - Dynamic Programming Challenge",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "73.0%",
    "description": "Given input parameters for Problem 69, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            69,
            70,
            71
          ],
          "target": 138
        },
        "expectedOutput": "138"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            74,
            75
          ],
          "target": 207
        },
        "expectedOutput": "207"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-70",
    "title": "70. Problem 70 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "80.0%",
    "description": "Given input parameters for Problem 70, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            70,
            71,
            72
          ],
          "target": 140
        },
        "expectedOutput": "140"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            75,
            76
          ],
          "target": 210
        },
        "expectedOutput": "210"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-71",
    "title": "71. Problem 71 - String Challenge",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "42.0%",
    "description": "Given input parameters for Problem 71, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            71,
            72,
            73
          ],
          "target": 142
        },
        "expectedOutput": "142"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            76,
            77
          ],
          "target": 213
        },
        "expectedOutput": "213"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-72",
    "title": "72. Problem 72 - Two Pointers Challenge",
    "difficulty": "Hard",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "49.0%",
    "description": "Given input parameters for Problem 72, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            72,
            73,
            74
          ],
          "target": 144
        },
        "expectedOutput": "144"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            77,
            78
          ],
          "target": 216
        },
        "expectedOutput": "216"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-73",
    "title": "73. Problem 73 - Sliding Window Challenge",
    "difficulty": "Easy",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "56.0%",
    "description": "Given input parameters for Problem 73, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            73,
            74,
            75
          ],
          "target": 146
        },
        "expectedOutput": "146"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            78,
            79
          ],
          "target": 219
        },
        "expectedOutput": "219"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-74",
    "title": "74. Problem 74 - Stack Challenge",
    "difficulty": "Medium",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "63.0%",
    "description": "Given input parameters for Problem 74, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            74,
            75,
            76
          ],
          "target": 148
        },
        "expectedOutput": "148"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            79,
            80
          ],
          "target": 222
        },
        "expectedOutput": "222"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-75",
    "title": "75. Problem 75 - Binary Search Challenge",
    "difficulty": "Hard",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "70.0%",
    "description": "Given input parameters for Problem 75, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            75,
            76,
            77
          ],
          "target": 150
        },
        "expectedOutput": "150"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            80,
            81
          ],
          "target": 225
        },
        "expectedOutput": "225"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-76",
    "title": "76. Problem 76 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "77.0%",
    "description": "Given input parameters for Problem 76, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            76,
            77,
            78
          ],
          "target": 152
        },
        "expectedOutput": "152"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            81,
            82
          ],
          "target": 228
        },
        "expectedOutput": "228"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-77",
    "title": "77. Problem 77 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "84.0%",
    "description": "Given input parameters for Problem 77, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            77,
            78,
            79
          ],
          "target": 154
        },
        "expectedOutput": "154"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            82,
            83
          ],
          "target": 231
        },
        "expectedOutput": "231"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-78",
    "title": "78. Problem 78 - Graphs Challenge",
    "difficulty": "Hard",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "46.0%",
    "description": "Given input parameters for Problem 78, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            78,
            79,
            80
          ],
          "target": 156
        },
        "expectedOutput": "156"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            83,
            84
          ],
          "target": 234
        },
        "expectedOutput": "234"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-79",
    "title": "79. Problem 79 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "53.0%",
    "description": "Given input parameters for Problem 79, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            79,
            80,
            81
          ],
          "target": 158
        },
        "expectedOutput": "158"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            84,
            85
          ],
          "target": 237
        },
        "expectedOutput": "237"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-80",
    "title": "80. Problem 80 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "60.0%",
    "description": "Given input parameters for Problem 80, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            80,
            81,
            82
          ],
          "target": 160
        },
        "expectedOutput": "160"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            85,
            86
          ],
          "target": 240
        },
        "expectedOutput": "240"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-81",
    "title": "81. Problem 81 - String Challenge",
    "difficulty": "Hard",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "67.0%",
    "description": "Given input parameters for Problem 81, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            81,
            82,
            83
          ],
          "target": 162
        },
        "expectedOutput": "162"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            86,
            87
          ],
          "target": 243
        },
        "expectedOutput": "243"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-82",
    "title": "82. Problem 82 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "74.0%",
    "description": "Given input parameters for Problem 82, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            82,
            83,
            84
          ],
          "target": 164
        },
        "expectedOutput": "164"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            87,
            88
          ],
          "target": 246
        },
        "expectedOutput": "246"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-83",
    "title": "83. Problem 83 - Sliding Window Challenge",
    "difficulty": "Easy",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "81.0%",
    "description": "Given input parameters for Problem 83, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            83,
            84,
            85
          ],
          "target": 166
        },
        "expectedOutput": "166"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            88,
            89
          ],
          "target": 249
        },
        "expectedOutput": "249"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-84",
    "title": "84. Problem 84 - Stack Challenge",
    "difficulty": "Hard",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "43.0%",
    "description": "Given input parameters for Problem 84, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            84,
            85,
            86
          ],
          "target": 168
        },
        "expectedOutput": "168"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            89,
            90
          ],
          "target": 252
        },
        "expectedOutput": "252"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-85",
    "title": "85. Problem 85 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "50.0%",
    "description": "Given input parameters for Problem 85, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            85,
            86,
            87
          ],
          "target": 170
        },
        "expectedOutput": "170"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            90,
            91
          ],
          "target": 255
        },
        "expectedOutput": "255"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-86",
    "title": "86. Problem 86 - Linked List Challenge",
    "difficulty": "Medium",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "57.0%",
    "description": "Given input parameters for Problem 86, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            86,
            87,
            88
          ],
          "target": 172
        },
        "expectedOutput": "172"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            91,
            92
          ],
          "target": 258
        },
        "expectedOutput": "258"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-87",
    "title": "87. Problem 87 - Trees Challenge",
    "difficulty": "Hard",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "64.0%",
    "description": "Given input parameters for Problem 87, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            87,
            88,
            89
          ],
          "target": 174
        },
        "expectedOutput": "174"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            92,
            93
          ],
          "target": 261
        },
        "expectedOutput": "261"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-88",
    "title": "88. Problem 88 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "71.0%",
    "description": "Given input parameters for Problem 88, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            88,
            89,
            90
          ],
          "target": 176
        },
        "expectedOutput": "176"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            93,
            94
          ],
          "target": 264
        },
        "expectedOutput": "264"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-89",
    "title": "89. Problem 89 - Dynamic Programming Challenge",
    "difficulty": "Easy",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "78.0%",
    "description": "Given input parameters for Problem 89, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            89,
            90,
            91
          ],
          "target": 178
        },
        "expectedOutput": "178"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            94,
            95
          ],
          "target": 267
        },
        "expectedOutput": "267"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-90",
    "title": "90. Problem 90 - Array Challenge",
    "difficulty": "Hard",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "40.0%",
    "description": "Given input parameters for Problem 90, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            90,
            91,
            92
          ],
          "target": 180
        },
        "expectedOutput": "180"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            95,
            96
          ],
          "target": 270
        },
        "expectedOutput": "270"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-91",
    "title": "91. Problem 91 - String Challenge",
    "difficulty": "Easy",
    "category": "String",
    "tags": [
      "String",
      "Algorithms"
    ],
    "acceptance": "47.0%",
    "description": "Given input parameters for Problem 91, implement an optimal algorithm using String techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            91,
            92,
            93
          ],
          "target": 182
        },
        "expectedOutput": "182"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            96,
            97
          ],
          "target": 273
        },
        "expectedOutput": "273"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply String techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-92",
    "title": "92. Problem 92 - Two Pointers Challenge",
    "difficulty": "Medium",
    "category": "Two Pointers",
    "tags": [
      "Two Pointers",
      "Algorithms"
    ],
    "acceptance": "54.0%",
    "description": "Given input parameters for Problem 92, implement an optimal algorithm using Two Pointers techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            92,
            93,
            94
          ],
          "target": 184
        },
        "expectedOutput": "184"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            97,
            98
          ],
          "target": 276
        },
        "expectedOutput": "276"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Two Pointers techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-93",
    "title": "93. Problem 93 - Sliding Window Challenge",
    "difficulty": "Hard",
    "category": "Sliding Window",
    "tags": [
      "Sliding Window",
      "Algorithms"
    ],
    "acceptance": "61.0%",
    "description": "Given input parameters for Problem 93, implement an optimal algorithm using Sliding Window techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            93,
            94,
            95
          ],
          "target": 186
        },
        "expectedOutput": "186"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            98,
            99
          ],
          "target": 279
        },
        "expectedOutput": "279"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Sliding Window techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-94",
    "title": "94. Problem 94 - Stack Challenge",
    "difficulty": "Medium",
    "category": "Stack",
    "tags": [
      "Stack",
      "Algorithms"
    ],
    "acceptance": "68.0%",
    "description": "Given input parameters for Problem 94, implement an optimal algorithm using Stack techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            94,
            95,
            96
          ],
          "target": 188
        },
        "expectedOutput": "188"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            99,
            100
          ],
          "target": 282
        },
        "expectedOutput": "282"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Stack techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-95",
    "title": "95. Problem 95 - Binary Search Challenge",
    "difficulty": "Easy",
    "category": "Binary Search",
    "tags": [
      "Binary Search",
      "Algorithms"
    ],
    "acceptance": "75.0%",
    "description": "Given input parameters for Problem 95, implement an optimal algorithm using Binary Search techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            95,
            96,
            97
          ],
          "target": 190
        },
        "expectedOutput": "190"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            100,
            101
          ],
          "target": 285
        },
        "expectedOutput": "285"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Binary Search techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-96",
    "title": "96. Problem 96 - Linked List Challenge",
    "difficulty": "Hard",
    "category": "Linked List",
    "tags": [
      "Linked List",
      "Algorithms"
    ],
    "acceptance": "82.0%",
    "description": "Given input parameters for Problem 96, implement an optimal algorithm using Linked List techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            96,
            97,
            98
          ],
          "target": 192
        },
        "expectedOutput": "192"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            101,
            102
          ],
          "target": 288
        },
        "expectedOutput": "288"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Linked List techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-97",
    "title": "97. Problem 97 - Trees Challenge",
    "difficulty": "Easy",
    "category": "Trees",
    "tags": [
      "Trees",
      "Algorithms"
    ],
    "acceptance": "44.0%",
    "description": "Given input parameters for Problem 97, implement an optimal algorithm using Trees techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            97,
            98,
            99
          ],
          "target": 194
        },
        "expectedOutput": "194"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            102,
            103
          ],
          "target": 291
        },
        "expectedOutput": "291"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Trees techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-98",
    "title": "98. Problem 98 - Graphs Challenge",
    "difficulty": "Medium",
    "category": "Graphs",
    "tags": [
      "Graphs",
      "Algorithms"
    ],
    "acceptance": "51.0%",
    "description": "Given input parameters for Problem 98, implement an optimal algorithm using Graphs techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            98,
            99,
            100
          ],
          "target": 196
        },
        "expectedOutput": "196"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            103,
            104
          ],
          "target": 294
        },
        "expectedOutput": "294"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Graphs techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-99",
    "title": "99. Problem 99 - Dynamic Programming Challenge",
    "difficulty": "Hard",
    "category": "Dynamic Programming",
    "tags": [
      "Dynamic Programming",
      "Algorithms"
    ],
    "acceptance": "58.0%",
    "description": "Given input parameters for Problem 99, implement an optimal algorithm using Dynamic Programming techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            99,
            100,
            101
          ],
          "target": 198
        },
        "expectedOutput": "198"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            104,
            105
          ],
          "target": 297
        },
        "expectedOutput": "297"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Dynamic Programming techniques to solve the problem in optimal time complexity."
  },
  {
    "id": "problem-100",
    "title": "100. Problem 100 - Array Challenge",
    "difficulty": "Medium",
    "category": "Array",
    "tags": [
      "Array",
      "Algorithms"
    ],
    "acceptance": "65.0%",
    "description": "Given input parameters for Problem 100, implement an optimal algorithm using Array techniques to return the target value.",
    "testCases": [
      {
        "id": 1,
        "name": "Sample 1",
        "input": {
          "nums": [
            100,
            101,
            102
          ],
          "target": 200
        },
        "expectedOutput": "200"
      },
      {
        "id": 2,
        "name": "Sample 2",
        "input": {
          "nums": [
            105,
            106
          ],
          "target": 300
        },
        "expectedOutput": "300"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "starterCodes": {
      "java": "class Solution {\n    public int solve(int[] nums, int target) {\n        return target;\n    }\n}",
      "python": "class Solution:\n    def solve(self, nums: list[int], target: int) -> int:\n        return target",
      "javascript": "var solve = function(nums, target) {\n    return target;\n};",
      "cpp": "#include <vector>\nclass Solution {\npublic:\n    int solve(std::vector<int>& nums, int target) {\n        return target;\n    }\n};",
      "typescript": "function solve(nums: number[], target?: number): number {\n    // Write solution here\n    return 0;\n};",
      "c": "#include <stdio.h>\n\nint solve(int* nums, int numsSize, int target) {\n    // Write solution here\n    return 0;\n}",
      "go": "package main\n\nfunc solve(nums []int, target int) int {\n    // Write solution here\n    return 0\n}",
      "rust": "impl Solution {\n    pub fn solve(nums: Vec<i32>, target: i32) -> i32 {\n        // Write solution here\n        0\n    }\n}",
      "ruby": "def solve(nums, target = nil)\n    # Write solution here\n    0\nend",
      "php": "class Solution {\n    function solve($nums, $target = null) {\n        // Write solution here\n        return 0;\n    }\n}"
    },
    "solutionHint": "Apply Array techniques to solve the problem in optimal time complexity."
  }
];
