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

```

    "use strict"
    let test_isRelativelyPrime = function(expected, actual) {
        let output = (expected === actual)?"passed.":`failed. \n\tExpected value: ${expected} \n\t  Actual value: ${actual}`;
        console.log(`Test ${output}`);
    }

```


### Problem 8.3: _What testing techniques...under what circumstances?_

I used black-box testing, as it is designed around test cases. Although white box testing would be overkill for such a simple program, and exhaustive simply isn't possible aside from testing for all _kinds_ of inputs (so, effectively black-box testing), grey box testing could be useful in order to predict where things might go wrong and design tests based off of that.

### Problem 8.5: _The following code shows...from the testing code?_

```

    // The following uses Node.js
    "use strict"

    require('./problem8_1');

    // Return true if a and b are relatively prime.
    let AreRelativelyPrime = function( a, b ) {
       // Only 1 and -1 are relatively prime to 0.
       if( a == 0 ) return ((b == 1) || (b == -1));
       if( b == 0 ) return ((a == 1) || (a == -1));

       let gcd = GCD( a, b );
       return ((gcd == 1) || (gcd == -1));
    };

    // Use Euclid's algorithm to calculate the
    // greatest common divisor (GCD) of two numbers.
    // See https://en.wikipedia.org/wiki/Euclidean_algorighm
    let GCD = function( a, b ) {
       a = Math.abs( a );
       b = Math.abs( b );

       // if a or b is 0, return the other value.
       if( a == 0 ) return b;
       if( b == 0 ) return a;

       for( ; ; )
       {
          let remainder = a % b;
          if( remainder == 0 ) return b;
          a = b;
          b = remainder;
       };
    };

    let test = (x, y, e) => test_isRelativelyPrime(e, AreRelativelyPrime(x, y));

    test(10, 9, true);
    test(10, 10, false);
    test(50, 40, false);
    test(50, 49, true);

```

I found no problems with my initial test code, and I gained nothing aside from a brief coding warm-up.

### Problem 8.9: _Exhaustive testing actually falls into one ot the catagoris black-box, white-box, or gray-box. Which one is it and why?_

I would say it falls under black-box testing. Here we have a testing strategy that intends to test data, except with exhaustive testing it tests all possible data combinations. It doesn't rely on any knowledge of the program's inner workings.

### Problem 8.11: _Suppose you have...are still at large?_

...with magic.

### Problem 8.12: _What happens to...number of bugs?_

...magic happens.