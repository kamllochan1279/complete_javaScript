//if-statement
{
    let age = 23 ;
    if(age>18){
        console.log("you can vote");
    }
    if(age<18){
    console.log("you cant vote");
    }
}

//if-else statement
{
    let number = 287;
    if(number%2 == 0){
        console.log("even")
    }else{
        console.log("odd")
    }
}

//else-if statement
{
    let age = 3;
    if(age>18){
        console.log("senior")
    }else if(age>15){
        console.log("sub senior")
    }else if(age>5) {
        console.log("junior")
    }else{
        console.log("bachha hai tu")
    }
}

//ternamry operator(1st type)
{
    let age =26;
    
     let result = age>=18 ? "adult" : "not adult";
     console.log(result);

}
//ternamry operator(2nd type)
{
    let age = 15;
    age>=18 ? console.log("adult") : console.log("not adult");
}

//switch statement
{
    let day = 3;
    let dayName;

    switch (day) {
    case 1:
    dayName = "Monday";
    break;
    case 2:
    dayName = "Tuesday";
    break;
    case 3:
    dayName = "Wednesday";
    break;
    case 4:
    dayName = "Thursday";
    break;
    case 5:
    dayName = "Friday";
    break;
    case 6:
    dayName = "Saturday";
    break;
    case 7:
    dayName = "Sunday";
    break;
    default:
    dayName = "Invalid day";
    }

    console.log(dayName); // Output: Wednesday
}

