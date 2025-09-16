let a = 7;
let b = 4;
console.log("a=",a,"b=",b)

//arithmatic operators
console.log("a+b = " , a+b);
console.log("a+b = " , a-b);
console.log("a+b = " , a*b);
console.log("a+b = " , a/b);

//modulo operator
console.log("a%b = " , a%b);        //output=reminder

//exponential operator
console.log("a**b = " , a**b);      //a**b i.e. a^b

//unary operator
//increment
console.log("a++ = " , a++);        //a++ i.e. a+1(post increment)
console.log("++b = " , ++a);        //pre-increment
//decrement
console.log("a-- = " , a--);        //a-- i.e. a-1(post decrement)
console.log("--a = " , --a);        //pre decrement

//assignment operator
a += 4;         //a=a+4
console.log(a); 

a -= 4;         //a=a+4
console.log(a); 

a *= 4;         //a=a+4
console.log(a); 

a /= 4;         //a=a+4
console.log(a); 

a %= 4;         //a=a+4
console.log(a); 

a **= 4;         //a=a+4
console.log(a); 

//comparision operator
console.log("a==b = " , a==b);      //equal to
console.log("a!=b = " , a!=b);      //not equal to
console.log("a===b = " , a===b);    //equal to and type(strict version )
console.log("a!==b = " , a!==b);    //not equal to and type(strict version)
console.log("a<b = " , a<b);
console.log("a>b = " , a>b);

//logical operator
let cond1 = a > b; //true
let cond2 = a !=b ; //true
let cond3 = a < b;  //false
let cond4 = b === 9;  //false

//logical AND
console.log("cond1 && cond2" , cond1 && cond2);
console.log("cond1 && cond3" , cond1 && cond3);
console.log("cond3 && cond2" , cond3 && cond2);
console.log("cond3 && cond4" , cond3 && cond4);

//logical OR
console.log("cond1 || cond2" , cond1 || cond2);
console.log("cond1 || cond3" , cond1 || cond3);
console.log("cond3 || cond2" , cond3 || cond2);
console.log("cond3 || cond4" , cond3 || cond4);

//logical NOT
console.log("!(a>b)" , !(a>b));
console.log("!(a<b)" , !(a<b));

