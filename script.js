
function sharePage() {

    if (navigator.share) {
        navigator.share({
            title: "Indian Bank",
            text: "Welcome to Indian Bank Website",
            url: window.location.href
        });
    } else {
        alert("Welcome to Indian Bank Website!");
    }

}

function showChat() {
    alert("Hello! Welcome to Indian Bank. How can I help you?");
}
