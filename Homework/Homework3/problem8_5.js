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