// age amra string er vitore onkgula jinish likhle seta alada alada line e use korte onk kahini korte hoto like + kora, then string er vitore /n use kora, onk kahini

const string = "amara bari jai \n" + 
"tarpor bhat khai" + "school e jai"
// console.log(string)

// eto kahini na kore amra keyboard er esc er niche backtck namok cotation er mto cinnho use kore sohoje kaj ta korte pari

const backtick = `ami bhat khai
mach dhori`
// console.log(backtick);

// tarpore ashi amra jookhon age string diye kono jog biyog ba gun er man dekhaite caitam. tokhon + deya abar peranitters call kora onk jhamela

function add(num1,  num2){
    const total = num1 + num2;
    const result = 'some of ' + num1 + ' and number ' + num2 + " total add " + total;
    console.log(result)
};
// add(10, 20);
// esb gap deya bal sal korar ceye amra ei jinish ta khub sohoje dynamic vabe use korte pari, like

function sub(num1, num2){
    const total = num1 - num2;
    const result = `ekhane ${num1} and ${num2} er biyog korar por man hoy ${total}`
    console.log(result);
}
// sub(50, 30);

// amra dynamic man use kore string diye kono kisur man ke sohoje discount o dite pari

const price = 100;

const discount = `ekhane 20% discount korar por price ${price * 0.8}`
console.log(discount)