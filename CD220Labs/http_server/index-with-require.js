 // Import the HTTP module
const http = require('http');

// Import the 'today' module
const today = require('./today');

// Define the request listener function
const requestListener = function (req, res) {
    res.writeHead(200); // Set the status code to 200 (OK)
    let dateValue = today.getDate(); // Call the getDate function from today module
    // Send the response with the greeting and current date
    let greeting = 'It still not morning';
    if (dateValue.getHours() >= 6 && dateValue.getHours() < 12) {
        greeting = 'Good Morning';
    } else if (dateValue.getHours() >= 12 && dateValue.getHours() < 18) {
        greeting = 'Good Afternoon';
    } else if (dateValue.getHours() >= 18 && dateValue.getHours() < 22) {
        greeting = 'Good Evening';
    } else {
        greeting = 'Good Night';
    }

    res.end(`${greeting}! The current date is ${dateValue}.`);
};

// Define the port number
const port = 8080;

// Create an HTTP server using the request listener function
const server = http.createServer(requestListener);

// Start the server and listen on the specified port
server.listen(port);
console.log('Server listening on port: ' + port);
