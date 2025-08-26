const delayss = seconds => {
    return new Promise((resolve , reject) => {
        if (typeof seconds !=='number'){
            reject(new Error('Argument seconds must be a number !'));
        }
        setTimeout(
            ()=>resolve(`${seconds}second delay is up`), 
            seconds * 1000);
    });
};
console.log('zero second');
delayss(1).then(msg=>`Total ${msg}`)
    