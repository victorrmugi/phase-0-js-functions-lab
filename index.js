function calculateTax(amount){
    let tax = (0.1 * amount);
    return tax;
}


function convertToUpperCase (text){
    return text.toUpperCase();
}

function findMaximum(num1,num2){
    if (num1>num2){
        return num1;
    }else{
        return num2;
    }
}
function isPalindrome(word){
    const normalized = word.toLowerCase();
    const reversed = normalized.split("").reverse().join("");
    return normalized === reversed;
}

function calculateDiscountedPrice(originalprice,discountpercentage){
    const discountAmount = (originalprice * (discountpercentage/100))
    const discountedPrice = originalprice - discountAmount;
    return discountedPrice;


}









// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };