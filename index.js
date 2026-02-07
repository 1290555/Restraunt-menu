let userchoice = prompt("What do you want to eat? (biryani/pizza)").toLowerCase()

function order(userchoice, type, size) {

    let items = ["biryani", "pizza"];
    let biryaniTypes = ["chicken", "beef"];
    let pizzaTypes = ["chicken", "beef"];
    let pizzaFlavours = ["fajita", "seekh", "chicken tikka"];
    let sizes = ["small", "medium", "large"];
    let price = 0;
    for (let i = 0; i < items.length; i++) {

        if (items[i] === userchoice) {

            let type = prompt("Which type do you want? (chicken/beef)").toLowerCase()

            for (let j = 0; j < biryaniTypes.length; j++) {

                if (type === biryaniTypes[j]) {

                    let size = prompt("What size do you want? (small/medium/large)").toLowerCase()

                    for (let k = 0; k < sizes.length; k++) {

                        if (size === sizes[k]) {

                            alert("You have ordered " + sizes[k] + " " + biryaniTypes[j] + " " + items[i])
                            break
                        } else {
                            console.log("Invalid size");

                        }

                    }
                    break
                }

                else {

                    console.log("I am sorry!. We don't have " + type + ".");

                }
            }
            break
        } else {
            console.log("I am sorry!. We don't have " + userchoice + " in menu.");
        }
    }
}
order(userchoice)