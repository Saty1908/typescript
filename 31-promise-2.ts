const delays = seconds => {
    return new Promise(resolve => {
        setTimeout(
            ()=>resolve(`${seconds}second delay is up`), 
            seconds * 1000);
    });
};
console.log('zero second');
delays(1).then((msg) => console.log(msg));
delays(3).then((msg)=>console.log(msg));