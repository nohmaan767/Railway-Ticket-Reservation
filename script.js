document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let source = document.getElementById("source").value;
    let destination = document.getElementById("destination").value;
    let date = document.getElementById("date").value;
    document.getElementById("result").innerText =
        "Train search requested from " + source + " to " + destination + " on " + date;
});