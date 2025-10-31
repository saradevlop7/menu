// Déclaration des taxis
let taxis = [
    { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 },
    { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 },
    { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 }
];

// Déclaration des demandes
let requests = [
    { reqId: 1, position: 20, duration: 3, time: 0 },
    { reqId: 2, position: 13, duration: 5, time: 2 },
    { reqId: 3, position: 10, duration: 4, time: 4 },
    { reqId: 4, position: 9, duration: 5, time: 5 }
];

// Fonction pour calculer la distance
function distance(a, b) {
    return Math.abs(a - b);
}

// Fonction pour trouver les taxis disponibles
function getAvailableTaxis(taxis) {
    return taxis.filter(taxi => taxi.available);
}

// Fonction pour trouver le taxi le plus proche
function findClosestTaxi(taxis, request) {
    if (taxis.length === 0) return null;

    let closestTaxi = taxis[0];
    let minDistance = distance(taxis[0].position, request.position);

    for (let i = 1; i < taxis.length; i++) {
        let dis = distance(taxis[i].position, request.position);
        if (dis < minDistance) {
            minDistance = dis;
            closestTaxi = taxis[i];
        }
    }

    console.log(`Closest taxi to request ${request.reqId} is Taxi ${closestTaxi.id} (distance = ${minDistance})`);
    return closestTaxi;
}

// Fonction pour attribuer un taxi à une demande
function assignTaxi(taxi, request) {
    if (taxi) {
        taxi.available = false;
        taxi.position = request.position;
        taxi.timeRemaining = request.duration;
        taxi.totalRides += 1;
    }
    console.log("Taxi assigned:", taxi);
}
let availableTaxis = getAvailableTaxis(taxis);
let chosenTaxi = findClosestTaxi(availableTaxis, requests[0]);
assignTaxi(chosenTaxi, requests[0]);
