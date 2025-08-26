// for (let letter of 'javascript'){
//     console.log(letter);
// }
// var topics = ['java','node','React'];
// for (let topic of topics){
//     console.log(topic);
// }
var topics = new Map();
topics.set('html', '/class.html')
    .set('CSS', '/class/javascrpit')
    .set('javaScript', '/class/javascript')
    .set('node', '/class/node');
// for (let topic of topics){
//     console.log(topic);
// }
for (let topic of topics.keys()) {
    console.log(topic);
}
