// problem 1

function newPrice(currentPrice, discount){
    let discountPrice = currentPrice * discount / 100;
    let finelPrice = currentPrice - discountPrice;
    console.log(finelPrice);

}
newPrice(2000, 15);


// problem 2

function validOtp(otp){
    let otpLenth = otp.length;

        if(otp.startsWith('ph-') && otpLenth >= 8){
            console.log(true)
        }
        else if(otp.startsWith(Number)){
            console.log(Invalid)
        }
        else{
            console.log(false)
        }
}
validOtp("ph-12366");


//problem 3

function finalScore(omr){
    if(omr.right + omr.wrong + omr.skip <= 100){
        let right = omr['right'];
        let wrong = omr['wrong'] * 50 / 100;
        let skip = 0;
        let rightMaines = right - wrong - skip;
        let rightMaines1 = Math.round(rightMaines);
        console.log( "Total Your Mark:", rightMaines1)
    }else{
        console.log("Invalid");
    }
}

finalScore({
    right: 67, 
    wrong: 23, 
    skip: 10
})



// problem 4

function gonoVote(array){
    let count = 0;
    let count1 = 0;
    
    array.forEach(element => {
        if(element === "ha"){
            count++
        }else if(element === "na"){
            count1++
        }else{
            console.log("invelid")
        }

    });

    if(count > count1){
        console.log(true);
    }else if(count == count1){
        console.log("equel");
    }
    else{
        console.log(false);
    }
}

gonoVote(["na", "ha", "na", "ha", "ha"]);



// problem 5

function  analyzeText(str){
    let word = str.split(' ');
    let word1 = word.join('').length;
    console.log("token:", word1);
    let longWord = "";
    
    for(let i = 0; i < word.length; i++){
        if(word[i].length > longWord.length){
           longWord = word[i];
        }
    }
    return longWord;
}

// const output = "Keep coding keep shining";
console.log("longwords:", analyzeText(output))