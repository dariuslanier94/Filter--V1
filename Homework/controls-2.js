// Franklin Lanier

function isLarger (a, b) {
    return a >= b;
}
console.log(isLarger(5, 3));
console.log(isLarger(2, 4));  
console.log(isLarger(5, 5));

function isSafeAirspeed (airspeed) {
    return airspeed >= 184 && airspeed <= 583;
}
console.log(isSafeAirspeed(200)); 
console.log(isSafeAirspeed(600));

function confirmAge (age) {
    if (age < 0) {
        return "Invalid age";
    }
    else if (age < 13) {
        return "Too young to participate.";
    }
    else if (age >= 13 && age <= 17) {
        return "You are allowed to participate.";
    } else {
        return "Too old to participate.";
    }
}
console.log(confirmAge(10)); 
console.log(confirmAge(15));  
console.log(confirmAge(20));
console.log(confirmAge(-5)); 