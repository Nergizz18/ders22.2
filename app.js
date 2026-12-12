function isValidNumber(number) {
    if (number.length === 12 && number.startsWith ("+7")) {
        return true ;
    }

    else {
      return false ;
        
    }

}
console.log(isValidNumber("+71234567890"));
console.log(isValidNumber("+70986543217"));
console.log(isValidNumber("+98765432210"));
console.log(isValidNumber("098765432123"));
console.log(isValidNumber("+7654321890"));



