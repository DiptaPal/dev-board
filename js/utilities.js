function getInnerTextByID(id) {
    return parseInt(document.getElementById(id).innerText);
}

function setInnerTextByID(id, taskNo) {
    if (id === "task") {
        document.getElementById(id).innerText = `0${taskNo}`;
    } else {
        document.getElementById(id).innerText = taskNo;
    }
}

function getCurrentTime() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Determine AM or PM
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour format to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // if hours is 0, make it 12

    // Add leading zero to minutes and seconds
    const strHours = hours.toString().padStart(2, "0");
    const strMinutes = minutes.toString().padStart(2, "0");
    const strSeconds = seconds.toString().padStart(2, "0");

    return `${strHours}:${strMinutes}:${strSeconds} ${ampm}`;
}
