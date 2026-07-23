// Set up a basic Express server
// Import express, define port 3000
// Add a GET route for '/' that returns "Hello World"
app.get('/', (req, res) => {
    res.send('Hello World');
});

// Start the server and log the port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}); 
