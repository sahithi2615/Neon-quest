
export function play(m, onDone, level = 1) {
    const levels = [
        [
            ["How many days are in a week?", ["5", "7", "10"], 1],
            ["What color is the sky on a clear day?", ["Blue", "Green", "Red"], 0],
            ["How many legs does a dog have?", ["2", "4", "6"], 1],
            ["Which animal gives us milk?", ["Cow", "Lion", "Tiger"], 0],
            ["What is 5 + 5?", ["8", "10", "12"], 1]
        ],
        [
            ["Which is the largest animal?", ["Elephant", "Blue Whale", "Giraffe"], 1],
            ["How many months are in a year?", ["10", "11", "12"], 2],
            ["What is the opposite of Hot?", ["Cold", "Warm", "Dry"], 0],
            ["Which fruit is yellow?", ["Apple", "Banana", "Grapes"], 1],
            ["What is 6 × 2?", ["10", "12", "14"], 1]
        ],
        [
            ["Which planet do we live on?", ["Mars", "Earth", "Jupiter"], 1],
            ["How many hours are in a day?", ["12", "24", "36"], 1],
            ["Which bird can talk like humans?", ["Parrot", "Crow", "Eagle"], 0],
            ["What is 20 - 8?", ["10", "12", "14"], 1],
            ["Which is a national animal of India?", ["Lion", "Tiger", "Horse"], 1]
        ],
        [
            ["Which part of the body helps us see?", ["Ears", "Eyes", "Nose"], 1],
            ["How many sides does a triangle have?", ["3", "4", "5"], 0],
            ["Which gas do humans breathe in?", ["Oxygen", "Carbon dioxide", "Helium"], 0],
            ["What is the capital of India?", ["Mumbai", "New Delhi", "Chennai"], 1],
            ["What is 9 + 6?", ["14", "15", "16"], 1]
        ],
        [
            ["Which festival is called the festival of lights?", ["Holi", "Diwali", "Eid"], 1],
            ["Which is the fastest land animal?", ["Cheetah", "Elephant", "Deer"], 0],
            ["How many colors are in a rainbow?", ["5", "7", "9"], 1],
            ["What is 8 × 3?", ["21", "24", "27"], 1],
            ["Which device is used to type?", ["Mouse", "Keyboard", "Monitor"], 1]
        ],
        [
            ["Which is the nearest star to Earth?", ["Sun", "Moon", "Sirius"], 0],
            ["Which organ pumps blood?", ["Brain", "Heart", "Lungs"], 1],
            ["What is 50 ÷ 5?", ["5", "10", "15"], 1],
            ["Which month comes after June?", ["May", "July", "August"], 1],
            ["Which animal lives in water?", ["Camel", "Fish", "Horse"], 1]
        ],
        [
            ["What is the freezing point of water?", ["0°C", "50°C", "100°C"], 0],
            ["Which is the largest continent?", ["Africa", "Asia", "Europe"], 1],
            ["What is 12 × 4?", ["36", "48", "52"], 1],
            ["Which sense organ helps us hear?", ["Eyes", "Ears", "Skin"], 1],
            ["How many minutes are in one hour?", ["30", "60", "90"], 1]
        ],
        [
            ["Which gas do plants take in?", ["Oxygen", "Carbon dioxide", "Hydrogen"], 1],
            ["Which is the smallest prime number?", ["1", "2", "3"], 1],
            ["Which planet is known as the Red Planet?", ["Mars", "Venus", "Saturn"], 0],
            ["What is the plural of Child?", ["Childs", "Children", "Childes"], 1],
            ["What is 100 - 35?", ["55", "65", "75"], 1]
        ],
        [
            ["Which part of a plant absorbs water?", ["Leaf", "Root", "Flower"], 1],
            ["Which is the largest ocean?", ["Indian", "Atlantic", "Pacific"], 2],
            ["What is 15 × 3?", ["35", "45", "55"], 1],
            ["Which animal is called the ship of the desert?", ["Horse", "Camel", "Donkey"], 1],
            ["How many letters are in the English alphabet?", ["24", "26", "28"], 1]
        ],
        [
            ["Which metal is liquid at room temperature?", ["Iron", "Mercury", "Gold"], 1],
            ["What is the square of 9?", ["18", "72", "81"], 2],
            ["Which planet has rings?", ["Saturn", "Mercury", "Earth"], 0],
            ["Which is the largest internal organ in the human body?", ["Heart", "Liver", "Brain"], 1],
            ["Which computer part displays pictures?", ["Monitor", "Keyboard", "CPU fan"], 0]
        ],
        [
            ["What is the chemical formula of water?", ["CO2", "H2O", "O2"], 1],
            ["Which is the hardest natural substance?", ["Gold", "Diamond", "Silver"], 1],
            ["What is 144 ÷ 12?", ["10", "12", "14"], 1],
            ["Which planet is closest to the Sun?", ["Venus", "Mercury", "Mars"], 1],
            ["Which word is a verb?", ["Run", "Blue", "Table"], 0]
        ],
        [
            ["Which blood cells help fight infections?", ["Red cells", "White cells", "Platelets"], 1],
            ["What is the value of 7 squared?", ["42", "49", "56"], 1],
            ["Which is the longest river in India?", ["Ganga", "Yamuna", "Godavari"], 0],
            ["Which device connects a computer to a network?", ["Router", "Printer", "Scanner"], 0],
            ["What is the past tense of Go?", ["Goed", "Went", "Gone"], 1]
        ],
        [
            ["Which vitamin do we get from sunlight?", ["Vitamin A", "Vitamin C", "Vitamin D"], 2],
            ["What is 25% of 200?", ["25", "50", "75"], 1],
            ["Which layer protects Earth from harmful UV rays?", ["Ozone layer", "Cloud layer", "Dust layer"], 0],
            ["Which is the largest mammal?", ["Elephant", "Blue Whale", "Giraffe"], 1],
            ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Power Utility"], 0]
        ],
        [
            ["Which force pulls objects towards Earth?", ["Magnetism", "Gravity", "Friction"], 1],
            ["What is the cube of 3?", ["9", "18", "27"], 2],
            ["Which is the main language used to structure web pages?", ["HTML", "CSS", "SQL"], 0],
            ["Which part of the cell contains genetic material?", ["Nucleus", "Cell wall", "Cytoplasm"], 0],
            ["How many degrees are in a right angle?", ["45", "90", "180"], 1]
        ],
        [
            ["Which instrument measures temperature?", ["Barometer", "Thermometer", "Speedometer"], 1],
            ["What is 15% of 300?", ["30", "45", "60"], 1],
            ["Which is the largest planet?", ["Earth", "Jupiter", "Neptune"], 1],
            ["Which punctuation mark ends a question?", ["Full stop", "Comma", "Question mark"], 2],
            ["Which memory is used for temporary storage in a computer?", ["ROM", "RAM", "DVD"], 1]
        ],
        [
            ["Which process changes water into vapor?", ["Freezing", "Evaporation", "Melting"], 1],
            ["What is the square root of 196?", ["12", "14", "16"], 1],
            ["Which organ helps humans breathe?", ["Lungs", "Kidneys", "Stomach"], 0],
            ["Which is the first month of the year?", ["March", "January", "April"], 1],
            ["Which key is used to create a space while typing?", ["Shift", "Spacebar", "Enter"], 1]
        ],
        [
            ["Which planet is famous for its Great Red Spot?", ["Jupiter", "Mars", "Venus"], 0],
            ["What is 3/4 of 100?", ["25", "50", "75"], 2],
            ["Which part of speech describes an action?", ["Noun", "Verb", "Adjective"], 1],
            ["Which energy comes from the Sun?", ["Solar energy", "Wind energy", "Sound energy"], 0],
            ["Which device is used to print documents?", ["Scanner", "Printer", "Speaker"], 1]
        ],
        [
            ["Which gas is most abundant in Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide"], 1],
            ["What is 18 × 5?", ["80", "90", "100"], 1],
            ["Which is the basic unit of life?", ["Tissue", "Cell", "Organ"], 1],
            ["Which ocean is between Africa and Australia?", ["Atlantic", "Indian", "Arctic"], 1],
            ["What does WWW stand for?", ["World Wide Web", "World Web Window", "Wide World Wire"], 0]
        ],
        [
            ["Which scientist is associated with the law of gravity?", ["Newton", "Einstein", "Edison"], 0],
            ["What is 225 ÷ 15?", ["12", "15", "18"], 1],
            ["Which part of the computer is called its brain?", ["CPU", "Mouse", "Monitor"], 0],
            ["Which is a renewable energy source?", ["Coal", "Solar energy", "Petrol"], 1],
            ["Which word means the same as Happy?", ["Sad", "Angry", "Joyful"], 2]
        ],
        [
            ["Which planet is known as the Morning Star?", ["Venus", "Mars", "Jupiter"], 0],
            ["What is 20% of 450?", ["80", "90", "100"], 1],
            ["Which part of the human body controls the nervous system?", ["Heart", "Brain", "Liver"], 1],
            ["Which computer language is commonly used to style web pages?", ["CSS", "SQL", "C"], 0],
            ["How many degrees are in a straight angle?", ["90", "180", "360"], 1]
        ]
    ];

    const questions = levels[Math.max(0, Math.min(19, level - 1))]
        .slice()
        .sort(() => Math.random() - 0.5);

    let i = 0;
    let score = 0;
    let finished = false;

    function draw() {
        if (i >= questions.length) {
            if (finished) return;
            finished = true;

            const percentage = Math.round(
                (score / questions.length) * 100
            );

            const passed = percentage >= 60;

            m.innerHTML = `
                <div class="game-ui">
                    <h2>${passed ? "🎉 LEVEL PASSED!" : "❌ LEVEL FAILED!"}</h2>
                    <div class="big-number">${score}/${questions.length}</div>
                    <p>Score: ${percentage}%</p>
                    <p>${passed
                        ? "Excellent! You unlocked the next level."
                        : "You need at least 60% to pass. Try again!"
                    }</p>
                </div>
            `;

            onDone(percentage, passed);
            return;
        }

        const q = questions[i];

        m.innerHTML = `
            <div class="game-ui">
                <p>LEVEL ${level} • QUESTION ${i + 1}/${questions.length}</p>
                <h2>${q[0]}</h2>
                ${q[1].map((answer, n) => `
                    <button class="game-btn" data-n="${n}">
                        ${answer}
                    </button>
                `).join("")}
            </div>
        `;

        m.querySelectorAll("button").forEach(button => {
            button.onclick = () => {
                if (finished) return;

                if (Number(button.dataset.n) === q[2]) {
                    score++;
                }

                i++;
                draw();
            };
        });
    }

    draw();
}
