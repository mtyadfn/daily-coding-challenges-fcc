function toSnake(camel) {

    const upLetter = camel.match(/[A-Z]/g);

    for(let i = 0; i < upLetter.length; i++){
        camel = camel.replace(upLetter[i], `_${upLetter[i].toLowerCase()}`);
    }

    return camel;
}