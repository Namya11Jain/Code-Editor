export const LANGUAGE = {
    java: "Java 17",
    python: "Python 3.10",
    cpp: "C++ 17",
    c: "C 11",
    javascript: "JavaScript (Node 20)",
    typescript: "TypeScript 5.0",
    go: "Go 1.21",
    rust: "Rust 1.75",
    ruby: "Ruby 3.2",
    php: "PHP 8.2",
};

export const LANGUAGE_CODE = {
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World from Java!");
    }
}`,

    python: `print("Hello, World from Python!")`,

    cpp: `#include <iostream>

int main() {
    std::cout << "Hello, World from C++!" << std::endl;
    return 0;
}`,

    c: `#include <stdio.h>

int main() {
    printf("Hello, World from C!\\n");
    return 0;
}`,

    javascript: `console.log("Hello, World from JavaScript!");`,

    typescript: `const greeting: string = "Hello, World from TypeScript!";
console.log(greeting);`,

    go: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World from Go!")
}`,

    rust: `fn main() {
    println!("Hello, World from Rust!");
}`,

    ruby: `puts "Hello, World from Ruby!"`,

    php: `<?php
echo "Hello, World from PHP!\\n";
?>`,
};
