
// Task 1: Decode the Following Reversed Messages
let msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let msg2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let msg3 = "!elpoep rehto morf tnereﬃd on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

// Function to decode by reversing
function decodeMessage(message) {
  return message.split('').reverse().join('');
}

// Log decoded messages
console.log("Decoded Message 1:", decodeMessage(msg1));
console.log("Decoded Message 2:", decodeMessage(msg2));
console.log("Decoded Message 3:", decodeMessage(msg3));
console.log("Decoded Message 4:", decodeMessage(msg4));


// Task 2: Write your own reverse messages
let myMsg1 = "You are stronger than you think.";
let myMsg2 = "Small steps every day lead to big change.";

// Encode (reverse them)
let reversed1 = myMsg1.split('').reverse().join('');
let reversed2 = myMsg2.split('').reverse().join('');

// Log both normal and reversed
console.log("Original 1:", myMsg1);
console.log("Reversed 1:", reversed1);

console.log("Original 2:", myMsg2);
console.log("Reversed 2:", reversed2);
