let prContainer = document.getElementById("profileContainer");
let imgContainer = document.getElementById("imgContainer");

let profileDetails = {
    imgSrc: "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/user-profile-img.png",
    name: "RAHUL ATTULURI",
    age: 25
};

prContainer.classList.add("d-flex", "flex-column", "justify-content-center");
imgContainer.classList.add("profile-card");
// image
let imgElement = document.createElement("img");
imgElement.src = profileDetails.imgSrc;
imgElement.classList.add("profile-card-img");

// name
let paraEle = document.createElement("p");
paraEle.textContent = profileDetails.name;
paraEle.classList.add("profile-name");
// age
let age = document.createElement("p");
age.textContent = "Age :" + profileDetails.age;
age.classList.add("age");

imgContainer.appendChild(imgElement);
imgContainer.appendChild(paraEle);
imgContainer.appendChild(age);