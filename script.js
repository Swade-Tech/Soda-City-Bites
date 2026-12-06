document.addEventListener("DOMContentLoaded", () => {
    // Home page: choose a food idea and link to its category.
    const surpriseButton = document.getElementById("surprise-button");
    const surpriseResult = document.getElementById("surprise-result");

    if (surpriseButton && surpriseResult) {
        const suggestions = [
            {
                label: "Try a seafood boil or shrimp and grits.",
                page: "southern-food.html",
                linkText: "Explore Southern Food"
            },
            {
                label: "Explore cuisines and flavors from around the world.",
                page: "international-food.html",
                linkText: "Explore International Food"
            },
            {
                label: "Look for a bakery treat or a refreshing drink.",
                page: "desserts-drinks.html",
                linkText: "Explore Desserts & Drinks"
            }
        ];

        let previousIndex = -1;

        surpriseButton.addEventListener("click", () => {
            let nextIndex = Math.floor(Math.random() * suggestions.length);

            if (suggestions.length > 1) {
                while (nextIndex === previousIndex) {
                    nextIndex = Math.floor(Math.random() * suggestions.length);
                }
            }

            previousIndex = nextIndex;
            const suggestion = suggestions[nextIndex];

            surpriseResult.replaceChildren();
            surpriseResult.append(document.createTextNode(suggestion.label + " "));

            const link = document.createElement("a");
            link.href = suggestion.page;
            link.textContent = suggestion.linkText;
            surpriseResult.append(link);
        });
    }

    // Recommend page: front-end form validation.
    const form = document.getElementById("recommendation-form");
    if (!form) return;

    const feedback = document.getElementById("form-feedback");

    const fields = [
        {
            input: document.getElementById("visitor-name"),
            error: document.getElementById("visitor-name-error"),
            message: "Enter your name (at least 2 characters).",
            validate: value => value.trim().length >= 2
        },
        {
            input: document.getElementById("visitor-email"),
            error: document.getElementById("visitor-email-error"),
            message: "Enter a valid email address.",
            validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        },
        {
            input: document.getElementById("restaurant"),
            error: document.getElementById("restaurant-error"),
            message: "Enter the restaurant name.",
            validate: value => value.trim().length > 0
        },
        {
            input: document.getElementById("cuisine"),
            error: document.getElementById("cuisine-error"),
            message: "Choose a food category.",
            validate: value => value !== ""
        },
        {
            input: document.getElementById("location"),
            error: document.getElementById("location-error"),
            message: "Enter the restaurant location.",
            validate: value => value.trim().length > 0
        },
        {
            input: document.getElementById("recommendation"),
            error: document.getElementById("recommendation-error"),
            message: "Write at least 15 characters about why you recommend it.",
            validate: value => value.trim().length >= 15
        }
    ];

    function validateField(field) {
        const valid = field.validate(field.input.value);
        field.input.setAttribute("aria-invalid", String(!valid));
        field.error.textContent = valid ? "" : field.message;
        return valid;
    }

    fields.forEach(field => {
        field.input.addEventListener("input", () => validateField(field));
        field.input.addEventListener("change", () => validateField(field));
    });

    form.addEventListener("submit", event => {
        event.preventDefault();
        feedback.textContent = "";
        feedback.classList.remove("error");

        const results = fields.map(validateField);
        const firstInvalidIndex = results.indexOf(false);

        if (firstInvalidIndex !== -1) {
            feedback.textContent = "Please correct the highlighted fields before submitting.";
            feedback.classList.add("error");
            fields[firstInvalidIndex].input.focus();
            return;
        }

        feedback.textContent =
            "Thank you! Your recommendation passed validation. This demo does not store or send your response.";
        form.reset();

        fields.forEach(field => {
            field.input.setAttribute("aria-invalid", "false");
            field.error.textContent = "";
        });
    });
});
