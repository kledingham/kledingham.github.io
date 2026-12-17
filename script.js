const form = document.getElementById("jigForm");

        form.addEventListener("submit", function(event) {
            const checkboxes = document.querySelectorAll('input[name="competition"]:checked');

            if (checkboxes.length === 0) {
                event.preventDefault();
                alert("Please select the competition(s) that interest you the most.");
            }
        });