const chalk = require("chalk");
function intro() {
    console.log("\n=======================================================");
    console.log("  Welcome to Anirudh Nayak's Interactive Resume CLI!");
    console.log("=======================================================\n");

    console.log("  Project Links:");
    console.log("  GitHub  : https://github.com/rudhn2001");
    console.log("  LinkedIn: https://www.linkedin.com/in/anirudh-nayak-6679831b7/\n");

    console.log("---------- About Me -----------------------------------");
    console.log("Data Engineer with hands-on experience in backend development");
    console.log("and native cloud data solutions. Skilled in designing and");
    console.log("optimizing scalable data pipelines, batch and streaming workflows,");
    console.log("and data-driven applications. Experienced in Python, SQL, Spark,");
    console.log("Airflow, and AWS. Passionate about building reliable and maintainable");
    console.log("systems for real-world problems.");
    console.log("-------------------------------------------------------\n");

    console.log("Note : Type 'help' to see the list of available commands.\n");
}

module.exports = intro;
