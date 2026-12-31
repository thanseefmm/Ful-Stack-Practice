$(document).ready(function() {
    function addTask() {
        const task = $("#task-input").val();

        if (task) {
            var $item = $("<li>").addClass("task-item");
            var $text = $("<span>").addClass("task-text").text(task);
            var $editButton = $("<button>").addClass("edit").text("Edit");
            var $deleteButton = $("<button>").addClass("delete").text("Delete");

            $item.append($text, " ", $editButton, " ", $deleteButton);
            $("#task-list").append($item);
            $("#task-input").val("");
        }
    }

    $("#add").on("click", addTask);

    $("#task-input").on("keypress", function(event) {
        if (event.which === 13) {
            addTask();
        }
    });

    $("#task-list").on("click", ".delete", function() {
        $(this).closest(".task-item").remove();
    });

    $("#task-list").on("click", ".edit", function() {
        const $text = $(this).siblings(".task-text");
        const updatedTask = prompt("Edit task:", $text.text());

        if (updatedTask !== null) {
            const newTask = updatedTask.trim();
            if (newTask) {
                $text.text(newTask);
            }
        }
    });

    $("#clear").on("click", function() {
        $("#task-list").empty();
    });
});