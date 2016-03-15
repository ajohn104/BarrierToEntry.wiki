# Homework 3

### Problem 7.1: _The greatest common divisor… are more effective._


```

    // Use Euclid's algorithm to calculate the GCD.
    private long GCD(long a, long b) {
        a = Math.Abs(a);
        b = Math.Abs(b);
        
        for(; ; )
        {
            long remainder = a % b;
            if (remainder == 0) return b;
            a = b;
            b = remainder;
        };
    }

```

### Problem 7.2: _Under what two conditions might you end up with the bad comments shown in the previous code?_

* You wrote the comments after writing the program, so you felt more inclined to explain _what each line does_ rather than _what each section is intended/expected to do_.
* You wrote the comments while writing the program, and thus felt inclined to explain each line (or perhaps every other line, etc) as you wrote it (similar to the previous case)

### Problem 7.4: _How could you apply offensive programming to the modified code you wrote for exercise 3?_

You could write code that "throws a tantrum" when invalid parameters are passed in. It would go right before the line `a = Math.Abs(a);`

### Problem 7.5: _Should you add error handling to the modified code you wrote for Exercise 4?_

Yes, but not for the parameters. Instead it would be intended to catch any mistakes you may have made within the code of the for loop, and potentially prevent crashing an entire program. 

### Problem 7.7: _Using top-down design...you make._

I'm assuming they have a phone, internet on that phone, are comfortable with using that phone for "smart-phone" tasks, and are comfortable with driving a car. I'm also assuming the market is at 321 Supermarket Drive, and that they have location services enabled on their phone.

1. Get in the car and turn it on.
2. Go to Google Maps, and input the address 321 Supermarket Drive, (insert rest of address here)
3. Follow the voiced instructions.
4. Park your car.
5. ??? ← very high level (the highest)
6. Profit

### Problem 8.1: _Two integers are...the isRelativelyPrime method._



### Problem 8.3: _What testing techniques...under what circumstances?_



### Problem 8.5: _The following code shows...from the testing code?_



### Problem 8.9: _Exhaustive testing actually falls into one ot the catagoris black-box, white-box, or gray-box. Which one is it and why?_



### Problem 8.11: _Suppose you have...are still at large?_



### Problem 8.12: _What happens to...number of bugs?_

