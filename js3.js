function checkEligibility(age) {
    if (age > 18) {
        return true;
    } else {
        return false;
    }
}

function checkSeats(totalSeats, bookedSeats) {
    let availableSeats = totalSeats - bookedSeats;

    if (availableSeats > 0) {
        return availableSeats;
    } else {
        return 0;
    }
}

function bookTicket(age, totalSeats, bookedSeats) {

    if (checkEligibility(age)) {

        console.log("Age eligible");

        let availableSeats = checkSeats(totalSeats, bookedSeats);

        if (availableSeats > 0) {
            console.log("Total Seats:", totalSeats);
            console.log("Booked Seats:", bookedSeats);
            console.log("Available Seats:", availableSeats);
            console.log("Ticket booked successfully!");
        } else {
            console.log("No seats available");
        }

    } else {
        console.log("Not eligible! Age must be above 18.");
    }
}

// Inputs
let age = 22;
let totalSeats = 100;
let bookedSeats = 60;

// Function call
bookTicket(age, totalSeats, bookedSeats);