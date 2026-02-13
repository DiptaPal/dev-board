document.getElementById("blog").addEventListener("click", function (event) {
    window.location.href = "https://diptapal.github.io/dev-board/blog.html";
});

// bg change
document.getElementById("bg-color").addEventListener("click", function (event) {
    const randomColor =
        "#" +
        Math.floor(Math.random() * 0xffffff)
            .toString(16)
            .padStart(6, "0");

    document.getElementById("body-color").style.backgroundColor = randomColor;
});

// present Day
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const presentDay = days[new Date().getDay()];
document.getElementById("present-day").innerText = `${presentDay} ,`;

// present date
const formattedDate = new Date()
    .toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    })
    .replace(",", "");
document.getElementById("present-date").innerText = formattedDate;

// timeline for task
const futureDate = new Date();
futureDate.setMonth(futureDate.getMonth() + 3);
const timeline = futureDate
    .toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
    .replace(",", "");

const timelines = document.querySelectorAll(".timeline");
timelines.forEach((el) => {
    el.innerText = timeline;
});

// task
const completeBtns = document.querySelectorAll(".complete-btn");

completeBtns.forEach((completeBtn) => {
    completeBtn.addEventListener("click", function (event) {
        const point = getInnerTextByID("point");
        const task = getInnerTextByID("task");

        const updatedTask = task - 1;
        const updatedPoint = point + 1;

        if (updatedTask === 0) {
            alert("Board Updated Successfully");
            alert("Congrats!!! You have completed all the current task.");
        } else {
            alert("Board Updated Successfully");
        }

        setInnerTextByID("task", updatedTask);
        setInnerTextByID("point", updatedPoint);

        event.target.disabled = true;
        event.target.style.cursor = "not-allowed";

        const taskName =
            event.target.parentNode.parentNode.children[1].innerText;

        const currentTime = getCurrentTime();
        const display = document.getElementById("task-display");
        const history = `
            <p class="rounded-[8px] bg-[#F4F7FF] p-[10px]">
                 You have complete The Task ${taskName} at ${currentTime}
            </p>
            `;
        display.innerHTML += history;
    });
});

// clean history
document.getElementById("clear-btn").addEventListener("click", function () {
    const display = document.getElementById("task-display");
    display.innerHTML = "";
});
