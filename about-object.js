// object ke cenar jonno onkgulon man use kora hoy like, 'KEYS' 'OBJECT.KEYS' dile eta maner name gulon mane key gulo dibe;
// emn onk ache jmn :"VALUES" "ENTRIES" "SEAL" "FREEZE" colo egulo use kori

const job = {
    name: 'tabuBhai',
    experience: 1,
    sallary : 2000,
    status: 'talak'
}
const keys = Object.keys(job);

// const values = Object.values(job)
// console.log(keys, values)

// suppose amra jdi object theke kono kisu delete korte cai tahole, js er nidristo ekta property e ache delete name e 

// delete job.sallary;

job.offer = 10000;
job.sallary = job.sallary + 5000
console.log(job)