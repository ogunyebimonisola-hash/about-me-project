window.onload = function () {
    alert("Welcome to my website");
}

function selectSkill(skill) {
    const skills = document.querySelectorAll("#skills li");
    const message = document.getElementById("skill-message");

    skills.forEach(item => item.classList.remove("active"));
    skill.classList.add("active");

}
