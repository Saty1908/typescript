const delay = seconds => {
    return new Promise(resolve => {
        setTimeout(resolve, seconds * 1000);
    });
};
console.log('zero second');
delay(1).then(() => console.log('one second'));
