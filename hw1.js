const labName = "DentalLab";
let totalOrders = 20;
let completedOrders = 10;
let isLabOpen = true;

console.log(labName);
console.log(totalOrders);
console.log(completedOrders);
console.log(isLabOpen);


function remainingOrders(total,completed){
    return total - completed;
}
let remaining= remainingOrders(20,8);

console.log(remaining);

let patient = [
    {
        name: "aamon",
        age: 28,
        orderStatus: "Completed"
    },
     {
        name: "gusion",
        age: 21,
        orderStatus: "Pending"
    },
     {
        name: "cici",
        age: 21,
        orderStatus: "Completed"
    }
]

console.log(patient[0].name);
console.log(patient[2].orderStatus);
patient.push("Dori").name;
console.log(patient.length);

let patients = [
    { name: "Aamon", age: 28, status: "Completed" },
    { name: "Gusion", age: 21, status: "Pending" },
    { name: "Cici", age: 24, status: "Completed" },
    { name: "Dori", age: 30, status: "Pending" }
];

let updatedPatients = patients.map(function(patient){
    return patient.name;
});

let pendingPatients = patients.filter(function(patient){
    return patient.status === "Pending";
});

console.log(updatedPatients);
console.log(pendingPatients);







