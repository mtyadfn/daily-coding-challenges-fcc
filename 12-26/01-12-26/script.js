function convertToKm(miles) {
    let kiloMeters = 0;
    if(miles >= 0){
        kiloMeters = miles * 1.60934;
    } else{return `this negative number`;}

    return Number.parseFloat(kiloMeters.toFixed(2));
}