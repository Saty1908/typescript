const delayss = seconds => {
    return new Promise(resolve => {
        setTimeout(
            ()=>resolve(`${seconds}second delay is up`), 
            seconds * 1000);
    });
};
console.log('zero second');
delayss(1).then(msg=>`Total ${msg}`)
    .then(msg =>`${msg}!!!!!`)
    .then(msg=>console.log(msg));
